"""
Contact API Router
Handles contact information retrieval and updates
"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from app.db import get_database

router = APIRouter(prefix="/api/contact", tags=["contact"])


class ContactInfo(BaseModel):
    phone: Optional[str] = None
    email: Optional[str] = None
    instagram: Optional[str] = None
    location: Optional[str] = None
    address: Optional[str] = None
    google_maps_link: Optional[str] = None


@router.get("")
async def get_contact():
    """Get contact information"""
    db = get_database()
    
    contact = await db.contact_info.find_one({})
    
    if contact:
        contact["_id"] = str(contact["_id"])
    else:
        # Return default structure if no data exists
        contact = {
            "phone": "",
            "email": "",
            "instagram": "",
            "location": "",
            "address": "",
            "google_maps_link": ""
        }
    
    return contact


@router.put("")
async def update_contact(contact: ContactInfo):
    """Update contact information"""
    db = get_database()
    
    contact_data = contact.model_dump(exclude_none=True)
    
    # Upsert: update if exists, insert if not
    result = await db.contact_info.update_one(
        {},
        {"$set": contact_data},
        upsert=True
    )
    
    return {
        "message": "Contact information updated successfully",
        "contact": contact_data
    }
