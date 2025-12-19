"""
Slides API Router
Returns carousel slide images for home page
"""
from fastapi import APIRouter
from app.db import get_database

router = APIRouter(prefix="/api/slides", tags=["slides"])


@router.get("")
async def get_slides():
    """Get all carousel slides"""
    db = get_database()
    slides = await db.slides.find({}).to_list(length=10)
    
    # Convert ObjectId to string for JSON serialization
    for slide in slides:
        slide["_id"] = str(slide["_id"])
    
    return slides
