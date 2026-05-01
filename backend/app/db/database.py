from sqlmodel import create_engine, SQLModel, Session
from app.core.config import settings
from urllib.parse import quote_plus

# In production, use securely stored passwords
mysql_url = f"mysql+pymysql://{settings.DB_USER}:{quote_plus(settings.DB_PASSWORD) if settings.DB_PASSWORD else ''}@{settings.DB_HOST}:{settings.DB_PORT}/{settings.DB_NAME}"

engine = create_engine(
    mysql_url, 
    echo=True, 
    pool_size=10, 
    max_overflow=20,
    pool_pre_ping=True
)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session
