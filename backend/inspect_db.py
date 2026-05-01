import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from app.db.database import engine
from sqlalchemy import inspect

inspector = inspect(engine)
print("Users table:")
for col in inspector.get_columns('users'):
    print(f"- {col['name']} ({col['type']})")

print("\nPatient Profile table:")
for col in inspector.get_columns('patient_profile'):
    print(f"- {col['name']} ({col['type']})")
