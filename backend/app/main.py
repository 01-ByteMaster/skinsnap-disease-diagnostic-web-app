from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import scans, users, auth
from app.db.database import create_db_and_tables

app = FastAPI(
    title="SkinSnap CDSS API",
    description="Clinical Decision Support System API for Skin Disease Detection",
    version="1.0.0"
)

# Configure CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    print("Initializing Database structure...")
    try:
        create_db_and_tables()
    except Exception as e:
        print(f"Warning: Database connection failed during startup initialization. {e}")

# Include Routers
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(scans.router, prefix="/api/scans", tags=["Scans"])
app.include_router(users.router, prefix="/api/users", tags=["Users"])

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "SkinSnap CDSS Backend is running smoothly."}
