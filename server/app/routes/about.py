"""
About Us API Router
Returns team info, descriptions, bullet points, and reviews
"""
from fastapi import APIRouter
from app.db import get_database

router = APIRouter(prefix="/api/about", tags=["about"])


@router.get("")
async def get_about():
    """Get about page content"""
    db = get_database()
    
    # Get about content (should be a single document)
    about_content = await db.about.find_one({})
    
    if about_content:
        about_content["_id"] = str(about_content["_id"])
    else:
        # Return default structure if no data exists
        about_content = {
            "team": [],
            "bullet_points": [],
            "reviews": []
        }
    
    return about_content
