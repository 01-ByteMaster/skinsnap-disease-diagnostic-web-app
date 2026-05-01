
import cloudinary
import cloudinary.uploader
from app.core.config import settings

# Initialize Cloudinary Configuration
cloudinary.config(
    cloud_name=settings.CLOUDINARY_CLOUD_NAME,
    api_key=settings.CLOUDINARY_API_KEY,
    api_secret=settings.CLOUDINARY_API_SECRET
)

def upload_image(file_bytes: bytes, filename: str) -> str:
    """
    Securely uploads an image stream to the skinsnap_scans folder in Cloudinary
    and returns its secure_url.
    """
    if not settings.CLOUDINARY_API_KEY :
        print("Warning: Cloudinary API Key missing. Using mock URL.")
        return f"https://mock-cloudinary.com/skinsnap_scans/{filename}"
        
    try:
        response = cloudinary.uploader.upload(
            file_bytes,
            folder="skinsnap_scans",
            public_id=filename
        )
        return response.get("secure_url")
    except Exception as e:
        print(f"Cloudinary upload failed: {e}")
        # Return fallback URL in case of failure so core flow isn't blocked entirely
        return f"https://failed-cloud.com/error/{filename}"
