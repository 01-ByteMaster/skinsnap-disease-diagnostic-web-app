import os
import sys
import uuid
from datetime import date
from sqlmodel import Session, select

# Add backend directory to Python path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.db.database import engine, create_db_and_tables
from app.db.models import User, UserRole, PatientProfile, DoctorProfile


def seed_data():
    print("Creating DB tables...")
    create_db_and_tables()
    
    with Session(engine) as session:
        # Check if users already exist
        existing_admin = session.exec(select(User).where(User.email == "admin@skinsnap.com")).first()
        if existing_admin:
            print("Mock data already exists. Skipping seed.")
            return

        print("Seeding mock data...")
        
        # 1. Admin (internal testing)
        admin = User(email="admin@skinsnap.com", password_hash="hashed_pw", role=UserRole.admin)
        session.add(admin)
        
        # 2. Doctor
        doctor_user = User(email="dr.smith@skinsnap.com", password_hash="hashed_pw", role=UserRole.doctor)
        session.add(doctor_user)
        session.commit()
        session.refresh(doctor_user)
        
        doctor_profile = DoctorProfile(
            user_id=doctor_user.id,
            medical_license="MD-12345-US",
            specialization="Dermatologist",
            status="Active"
        )
        session.add(doctor_profile)
        
        # 3. Patients (2)
        patient1 = User(email="john.doe@email.com", password_hash="hashed_pw", role=UserRole.patient)
        patient2 = User(email="jane.smith@email.com", password_hash="hashed_pw", role=UserRole.patient)
        session.add(patient1)
        session.add(patient2)
        session.commit()
        
        session.refresh(patient1)
        session.refresh(patient2)
        
        profile1 = PatientProfile(
            user_id=patient1.id,
            dob=date(1990, 5, 15),
            biological_sex="Male"
        )
        profile2 = PatientProfile(
            user_id=patient2.id,
            dob=date(1985, 11, 20),
            biological_sex="Female"
        )
        session.add(profile1)
        session.add(profile2)
        
        session.commit()
        print("Mock data seeded successfully!")
        print(f"Doctor User ID: {doctor_user.id}")
        print(f"Patient 1 User ID: {patient1.id}")
        print(f"Patient 2 User ID: {patient2.id}")

if __name__ == "__main__":
    seed_data()
