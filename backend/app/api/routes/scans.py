import uuid
import logging
from datetime import date
from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException, status, BackgroundTasks, Response
from sqlmodel import Session, select
from sqlalchemy.orm import joinedload
from app.db.database import get_session, engine
from app.db.models import Scan, AIResult, PatientProfile, User, UserRole
from app.ml.engine import predict_lesion
from app.services.cloudinary import upload_image
from app.core.security import get_current_user
from app.services.pdf_generator import generate_medical_report

# Configure Logger for Background architecture
logger = logging.getLogger("scans")
logger.setLevel(logging.INFO)
if not logger.handlers:
    ch = logging.StreamHandler()
    ch.setFormatter(logging.Formatter("[%(asctime)s] %(levelname)s in %(module)s: %(message)s"))
    logger.addHandler(ch)

router = APIRouter()

def process_scan_background(scan_id: uuid.UUID, file_bytes: bytes, patient_id: uuid.UUID):
    """Background ML task to process the scan async without holding the HTTP response open"""
    logger.info(f"Background task started for Scan ID: {scan_id}")
    
    with Session(engine) as session:
        scan = session.get(Scan, scan_id)
        if not scan:
            logger.error(f"CRITICAL: Scan ID {scan_id} not found in DB during background fetch.")
            return

        try:
            logger.info("Executing TensorFlow inference predict_lesion()...")
            prediction = predict_lesion(file_bytes)
            logger.info(f"ML inferred successfully! Diagnosis: {prediction['diagnosis']} ({prediction['confidence']:.2f})")

            # Save AI_Result record
            new_ai_result = AIResult(
                scan_id=scan.id,
                diagnosis=prediction["diagnosis"],
                confidence=prediction["confidence"],
                risk_level=prediction["risk_level"],
                raw_probabilities=prediction["raw_probabilities"]
            )
            session.add(new_ai_result)

            # Update Scan Status to Completed
            scan.status = "Completed"
            session.add(scan)

            # Update Patient Total Scans (decoupled to avoid blocking primary upload request)
            patient = session.get(PatientProfile, patient_id)
            if patient:
                patient.total_scans += 1
                session.add(patient)

            session.commit()
            logger.info(f"Success: Database fully updated. Scan ID {scan_id} transitioning to Completed.")

        except Exception as e:
            logger.error(f"FAILURE during background processing of {scan_id}: {str(e)}")
            scan.status = "Failed"
            scan.error_message = str(e)
            session.add(scan)
            session.commit()

@router.post("/upload")
async def upload_scan(
    background_tasks: BackgroundTasks,
    patient_id: uuid.UUID = Form(...),
    file: UploadFile = File(...),
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    logger.info(f"HTTP Post /upload received for patient_id: {patient_id}")
    
    # Enforce Role Based Access Control
    if current_user.role == UserRole.patient and current_user.id != patient_id:
        logger.warning(f"HTTP 403: User {current_user.id} attempted unauthorized upload.")
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized to upload for this patient")

    patient = session.get(PatientProfile, patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient profile not found")

    file_bytes = await file.read()
    
    # Send to Cloudinary synchronously to securely store image + grab URL quickly
    try:
        filename = f"{uuid.uuid4()}_{file.filename}"
        logger.info(f"Transferring image to Cloudinary: {filename}")
        secure_url = upload_image(file_bytes, filename)
        print(secure_url)
    except Exception as e:
        logger.error(f"Cloudinary Transfer Failed: {str(e)}")
        print(e.__cause__)
        raise HTTPException(status_code=500, detail=f"Image offload failed: {str(e)}")

    # Save to Database immediately with "Processing" state
    new_scan = Scan(
        patient_id=patient_id,
        image_url=secure_url,
        status="Processing"
    )
    session.add(new_scan)
    session.commit()
    session.refresh(new_scan)
    
    logger.info(f"Database Record Created: Scan ID {new_scan.id} (Status: Processing)")

    # Dispatch ML Work to Background Micro-Architecture
    logger.info("Offloading ML logic to Background Tasks.")
    background_tasks.add_task(process_scan_background, new_scan.id, file_bytes, patient_id)

    # Return HTTP Response instantly
    return {
        "scan": new_scan,
        "message": "Scan uploaded. Background ML process initiated.",
        "secure_url" : secure_url
    }

@router.get("/status/{scan_id}")
def get_scan_status(scan_id: uuid.UUID, session: Session = Depends(get_session), current_user: User = Depends(get_current_user)):
    """Async client polling endpoint to fetch real-time background processing status"""
    scan = session.get(Scan, scan_id)
    if not scan:
        raise HTTPException(status_code=404, detail="Scan not found")
        
    if current_user.role == UserRole.patient and scan.patient_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
        
    response = {
        "status": scan.status,
        "error_message": scan.error_message,
        "scan_id": scan.id
    }
    
    if scan.status == "Completed":
        logger.info(f"Scan ID {scan_id} verified Completed by Client Poll.")
        response["scan"] = scan
        response["ai_result"] = scan.ai_result
        
        patient_profile = session.get(PatientProfile, scan.patient_id)
        scan_user = session.get(User, scan.patient_id)
        
        if patient_profile and scan_user:
            today = date.today()
            age = today.year - patient_profile.dob.year - ((today.month, today.day) < (patient_profile.dob.month, patient_profile.dob.day))
            response["patient_details"] = {
                "name": scan_user.full_name,
                "dob": patient_profile.dob.strftime("%d-%m-%Y") if patient_profile.dob else "Unknown",
                "age": age,
                "referring_physician": patient_profile.referring_physician or "Self-Referred"
            }
        
    return response

@router.get("/")
def get_scans(session: Session = Depends(get_session), current_user: User = Depends(get_current_user)):
    """Retrieve scans, secured by role"""
    if current_user.role == UserRole.patient:
        scans = session.exec(select(Scan).options(joinedload(Scan.ai_result)).where(Scan.patient_id == current_user.id)).unique().all()
    else:
        scans = session.exec(select(Scan).options(joinedload(Scan.ai_result))).unique().all()
    return scans

@router.get("/me")
def get_my_scans(session: Session = Depends(get_session), current_user: User = Depends(get_current_user)):
    """Retrieve currently logged in patient's scans with AI Results"""
    # Optimized: Fetch scans and their relationships using joinedload eager fetching
    scans = session.exec(select(Scan).options(joinedload(Scan.ai_result)).where(Scan.patient_id == current_user.id)).unique().all()
    
    # Eagerly attach AI results to the scan dict response to prevent lazy load errors after session close
    results = []
    
    patient_profile = session.get(PatientProfile, current_user.id)
    today = date.today()
    age = today.year - patient_profile.dob.year - ((today.month, today.day) < (patient_profile.dob.month, patient_profile.dob.day)) if patient_profile else 0
    patient_details = {
        "name": current_user.full_name,
        "dob": patient_profile.dob.strftime("%d-%m-%Y") if patient_profile and patient_profile.dob else "Unknown",
        "age": age,
        "referring_physician": patient_profile.referring_physician if patient_profile and patient_profile.referring_physician else "Self-Referred"
    }
    
    for scan in scans:
        results.append({
            "id": scan.id,
            "patient_id": scan.patient_id,
            "image_url": scan.image_url,
            "timestamp": scan.timestamp,
            "ai_result": scan.ai_result,
            "patient_details": patient_details
        })
    return results

@router.get("/{scan_id}/report")
def get_scan_report(scan_id: uuid.UUID, session: Session = Depends(get_session), current_user: User = Depends(get_current_user)):
    """Generate and return a PDF report for a scan"""
    scan = session.get(Scan, scan_id)
    if not scan:
        raise HTTPException(status_code=404, detail="Scan not found")
        
    # Security: Ensure only the patient or a doctor can view the report
    if current_user.role == UserRole.patient and scan.patient_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to view this report")
        
    patient_profile = session.get(PatientProfile, scan.patient_id)
    scan_user = session.get(User, scan.patient_id)
    
    try:
        pdf_bytes = generate_medical_report(scan=scan, patient_profile=patient_profile, user=scan_user, ai_result=scan.ai_result)
        
        return Response(
            content=pdf_bytes,
            media_type="application/pdf",
            headers={
                "Content-Disposition": f'attachment; filename="SkinSnap_Report_{scan_id}.pdf"'
            }
        )
    except Exception as e:
        logger.error(f"Failed to generate PDF for scan {scan_id}: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to generate PDF report")

