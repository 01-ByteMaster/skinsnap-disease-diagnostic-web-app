import uuid
from datetime import datetime, date
from typing import Optional, List
from enum import Enum
from sqlmodel import SQLModel, Field, Relationship, String, Column, JSON
from sqlalchemy import String as SAString

class UserRole(str, Enum):
    patient = "patient"
    doctor = "doctor"
    admin = "admin"

class User(SQLModel, table=True):
    __tablename__ = "users"
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    email: str = Field(unique=True, index=True)
    password_hash: str
    full_name: str = Field(default="Unknown Patient")
    role: UserRole = Field(default=UserRole.patient)
    created_at: datetime = Field(default_factory=datetime.utcnow)

    patient_profile: Optional["PatientProfile"] = Relationship(back_populates="user")
    doctor_profile: Optional["DoctorProfile"] = Relationship(back_populates="user")

class PatientProfile(SQLModel, table=True):
    __tablename__ = "patient_profile"
    user_id: uuid.UUID = Field(foreign_key="users.id", primary_key=True)
    dob: date
    biological_sex: str
    total_scans: int = Field(default=0)
    referring_physician: Optional[str] = None

    user: User = Relationship(back_populates="patient_profile")
    scans: List["Scan"] = Relationship(back_populates="patient")

class DoctorProfile(SQLModel, table=True):
    __tablename__ = "doctor_profile"
    user_id: uuid.UUID = Field(foreign_key="users.id", primary_key=True)
    medical_license: str = Field(unique=True)
    specialization: str
    status: str = Field(default="Active")

    user: User = Relationship(back_populates="doctor_profile")
    verdicts: List["DoctorVerdict"] = Relationship(back_populates="doctor")

class Scan(SQLModel, table=True):
    __tablename__ = "scans"
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    patient_id: uuid.UUID = Field(foreign_key="patient_profile.user_id")
    image_url: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

    status: str = Field(default="Processing")
    error_message: Optional[str] = None

    patient: PatientProfile = Relationship(back_populates="scans")
    ai_result: Optional["AIResult"] = Relationship(back_populates="scan")
    doctor_verdicts: List["DoctorVerdict"] = Relationship(back_populates="scan")

class AIResult(SQLModel, table=True):
    __tablename__ = "ai_result"
    scan_id: uuid.UUID = Field(foreign_key="scans.id", primary_key=True)
    diagnosis: str
    confidence: float
    risk_level: str
    raw_probabilities: dict = Field(default={}, sa_column=Column(JSON))

    scan: Scan = Relationship(back_populates="ai_result")

class DoctorVerdict(SQLModel, table=True):
    __tablename__ = "doctor_verdict"
    scan_id: uuid.UUID = Field(foreign_key="scans.id", primary_key=True)
    doctor_id: uuid.UUID = Field(foreign_key="doctor_profile.user_id", primary_key=True)
    is_correct: bool
    clinical_notes: Optional[str] = None

    scan: Scan = Relationship(back_populates="doctor_verdicts")
    doctor: DoctorProfile = Relationship(back_populates="verdicts")
