"""
Bookings API Router
Handles wedding hall booking creation and WhatsApp notification
"""
from datetime import datetime
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.db import get_database
from app.utils import send_whatsapp_notification

router = APIRouter(prefix="/api/bookings", tags=["bookings"])


class BookingRequest(BaseModel):
    name: str
    phone: str
    place_name: str
    date_of_booking: str
    no_of_people: int


@router.post("")
async def create_booking(booking: BookingRequest):
    """Create a new booking and notify owner via WhatsApp"""
    db = get_database()
    
    # Prepare booking data
    booking_data = {
        "name": booking.name,
        "phone": booking.phone,
        "place_name": booking.place_name,
        "date_of_booking": booking.date_of_booking,
        "no_of_people": booking.no_of_people,
        "status": "pending",
        "created_at": datetime.utcnow(),
        "owner_notified": False
    }
    
    # Save to MongoDB
    result = await db.bookings.insert_one(booking_data)
    booking_data["_id"] = str(result.inserted_id)
    
    # Send WhatsApp notification to owner
    notification_result = await send_whatsapp_notification(booking_data)
    
    # Update booking with notification status
    await db.bookings.update_one(
        {"_id": result.inserted_id},
        {"$set": {"owner_notified": notification_result.get("owner_notified", False)}}
    )
    
    booking_data["owner_notified"] = notification_result.get("owner_notified", False)
    
    return {
        "message": "Booking created successfully",
        "booking": booking_data,
        "notification": notification_result
    }
