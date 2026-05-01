import datetime
from fpdf import FPDF
from app.db.models import Scan, PatientProfile, User, AIResult

class ReportPDF(FPDF):
    def header(self):
        self.set_font("helvetica", "B", 18)
        self.set_text_color(33, 75, 138) # Brand Primary (#214b8a)
        self.cell(0, 10, "SkinSnap - AI Clinical Report", new_x="LMARGIN", new_y="NEXT", align="C")
        self.set_line_width(0.5)
        self.set_draw_color(33, 75, 138)
        self.line(10, 22, 200, 22)
        self.ln(15)

    def footer(self):
        self.set_y(-15)
        self.set_font("helvetica", "I", 8)
        self.set_text_color(128, 128, 128)
        self.cell(0, 10, f"Page {self.page_no()}", align="C")

def generate_medical_report(scan: Scan, patient_profile: PatientProfile, user: User, ai_result: AIResult) -> bytearray:
    pdf = ReportPDF()
    pdf.add_page()
    
    # Patient Info section
    pdf.set_font("helvetica", "B", 14)
    pdf.set_text_color(0, 0, 0)
    pdf.cell(0, 10, "Patient Details", new_x="LMARGIN", new_y="NEXT", border="B")
    pdf.ln(3)
    
    pdf.set_font("helvetica", "", 12)
    pdf.cell(40, 8, "Patient ID:", 0, 0)
    pdf.cell(0, 8, str(patient_profile.user_id), 0, 1)
    
    pdf.cell(40, 8, "Email:", 0, 0)
    pdf.cell(0, 8, str(user.email), 0, 1)
    
    age = "N/A"
    if patient_profile.dob:
        age_val = datetime.date.today().year - patient_profile.dob.year
        age = str(age_val)
        
    pdf.cell(40, 8, "Date of Birth:", 0, 0)
    pdf.cell(0, 8, f"{patient_profile.dob} (Age: {age})", 0, 1)
    
    pdf.cell(40, 8, "Biological Sex:", 0, 0)
    pdf.cell(0, 8, patient_profile.biological_sex.capitalize(), 0, 1)
    
    pdf.ln(10)
    
    # AI Scan section
    pdf.set_font("helvetica", "B", 14)
    pdf.cell(0, 10, "AI Analysis Results", new_x="LMARGIN", new_y="NEXT", border="B")
    pdf.ln(3)
    
    pdf.set_font("helvetica", "", 12)
    pdf.cell(50, 8, "Scan Date:", 0, 0)
    pdf.cell(0, 8, scan.timestamp.strftime("%Y-%m-%d %H:%M:%S"), 0, 1)
    
    if ai_result:
        pdf.set_font("helvetica", "B", 12)
        pdf.cell(50, 8, "Primary Diagnosis:", 0, 0)
        pdf.set_text_color(33, 75, 138)
        pdf.cell(0, 8, ai_result.diagnosis.upper(), 0, 1)
        pdf.set_text_color(0, 0, 0)
        
        pdf.set_font("helvetica", "", 12)
        pdf.cell(50, 8, "Confidence Score:", 0, 0)
        pdf.cell(0, 8, f"{ai_result.confidence * 100:.2f}%", 0, 1)
        
        pdf.cell(50, 8, "Risk Level:", 0, 0)
        
        if ai_result.risk_level == "High Risk":
            pdf.set_text_color(220, 38, 38)
        elif ai_result.risk_level == "Moderate Risk":
            pdf.set_text_color(202, 138, 4)
        else:
            pdf.set_text_color(22, 163, 74)
            
        pdf.cell(0, 8, ai_result.risk_level, 0, 1)
        pdf.set_text_color(0, 0, 0)
        
        pdf.ln(10)
        pdf.set_font("helvetica", "I", 10)
        pdf.multi_cell(0, 6, "Note: This is an AI-generated clinical aid, not a definitive diagnosis. "
                             "Immediate consultation with a dermatologist is recommended for biopsy "
                             "and further histopathological examination if risk is Moderate or High.")
                             
    else:
         pdf.cell(0, 8, "Diagnosis pending or failed.", 0, 1)
         
    pdf.ln(10)
    
    # Let's try to add the image if it's available. Cloudinary URL handles well usually.
    if scan.image_url:
        pdf.set_font("helvetica", "B", 12)
        pdf.cell(0, 10, "Analyzed Image:", new_x="LMARGIN", new_y="NEXT")
        try:
            pdf.image(scan.image_url, x=10, w=100)
        except Exception as e:
            print(f"Failed to embed PDF image: {e}")
            pdf.set_font("helvetica", "I", 10)
            pdf.cell(0, 10, "[Image embedding failed, please view on portal]", 0, 1)
            
    return bytes(pdf.output())
