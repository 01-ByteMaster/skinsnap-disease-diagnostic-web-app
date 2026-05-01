
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlmodel import Session, select
from typing import Optional
from datetime import date
from pydantic import BaseModel

from app.db.database import get_session
from app.db.models import User, UserRole, PatientProfile, DoctorProfile
from app.core.security import verify_password, get_password_hash, create_access_token, get_current_user

router = APIRouter()

class UserRegister(BaseModel):
    email: str
    password: str
    role: UserRole
    # Optional fields based on role
    full_name: Optional[str] = None
    dob: Optional[date] = None
    biological_sex: Optional[str] = None
    medical_license: Optional[str] = None
    specialization: Optional[str] = None

@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(user_in: UserRegister, session: Session = Depends(get_session)):
    existing_user = session.exec(select(User).where(User.email == user_in.email)).first()
    if existing_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already registered")
        
    user = User(
        email=user_in.email,
        password_hash=get_password_hash(user_in.password),
        role=user_in.role,
        full_name=user_in.full_name or "Unknown Patient"
    )
    session.add(user)
    session.commit()
    session.refresh(user)
    
    # Create respective profile
    if user.role == UserRole.patient:
        profile = PatientProfile(
            user_id=user.id,
            dob=user_in.dob or date.today(),
            biological_sex=user_in.biological_sex or "Other"
        )
        session.add(profile)
    elif user.role == UserRole.doctor:
        profile = DoctorProfile(
            user_id=user.id,
            medical_license=user_in.medical_license or f"PENDING-{user.id}",
            specialization=user_in.specialization or "General"
        )
        session.add(profile)
        
    session.commit()
    return {"message": "User created successfully", "user_id": user.id}

@router.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(), session: Session = Depends(get_session)):
    user = session.exec(select(User).where(User.email == form_data.username)).first()
    if not user or not verify_password(form_data.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
        
    access_token = create_access_token(data={"sub": str(user.id), "role": user.role})
    return {
        "access_token": access_token, 
        "token_type": "bearer", 
        "role": user.role, 
        "user_id": str(user.id)
    }

@router.get("/me")
def get_me(current_user: User = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "email": current_user.email,
        "role": current_user.role,
        "created_at": current_user.created_at
    }
