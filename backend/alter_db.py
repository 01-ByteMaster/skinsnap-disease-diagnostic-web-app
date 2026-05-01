import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from app.db.database import engine
from sqlalchemy import text

with engine.begin() as conn:
    try:
        conn.execute(text("ALTER TABLE users ADD COLUMN full_name VARCHAR(255) DEFAULT 'Unknown Patient'"))
        print("Column full_name added successfully.")
    except Exception as e:
        print(f"Error: {e}")

