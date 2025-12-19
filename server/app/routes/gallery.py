"""
Gallery API Router
Handles image gallery with category filtering and uploads
"""
import os
import uuid
from datetime import datetime
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from app.db import get_database

router = APIRouter(prefix="/api/gallery", tags=["gallery"])

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "uploads")


@router.get("")
async def get_gallery(category: str = None):
    """Get gallery images, optionally filtered by category"""
    db = get_database()
    
    query = {}
    if category:
        query["category"] = category
    
    images = await db.gallery.find(query).to_list(length=100)
    
    # Convert ObjectId to string
    for image in images:
        image["_id"] = str(image["_id"])
    
    return images


@router.post("")
async def upload_image(
    file: UploadFile = File(...),
    category: str = Form(default="Function Hall"),
    uploader_name: str = Form(default="Anonymous")
):
    """Upload an image to the gallery"""
    db = get_database()
    
    # Validate file type
    allowed_types = ["image/jpeg", "image/png", "image/gif", "image/webp"]
    if file.content_type not in allowed_types:
        raise HTTPException(status_code=400, detail="Invalid file type. Only images are allowed.")
    
    # Create unique filename
    file_extension = file.filename.split(".")[-1] if "." in file.filename else "jpg"
    unique_filename = f"{uuid.uuid4()}.{file_extension}"
    file_path = os.path.join(UPLOAD_DIR, unique_filename)
    
    # Ensure upload directory exists
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    
    # Save file
    try:
        contents = await file.read()
        with open(file_path, "wb") as f:
            f.write(contents)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")
    
    # Save metadata to MongoDB
    image_data = {
        "filename": unique_filename,
        "original_filename": file.filename,
        "category": category,
        "uploader_name": uploader_name,
        "image_url": f"/uploads/{unique_filename}",
        "uploaded_at": datetime.utcnow()
    }
    
    result = await db.gallery.insert_one(image_data)
    image_data["_id"] = str(result.inserted_id)
    
    return {
        "message": "Image uploaded successfully",
        "image": image_data
    }
