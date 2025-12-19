"""
Utility functions for the wedding hall booking system
"""
import os
from dotenv import load_dotenv

load_dotenv()

# Twilio configuration
TWILIO_ACCOUNT_SID = os.getenv("TWILIO_ACCOUNT_SID")
TWILIO_AUTH_TOKEN = os.getenv("TWILIO_AUTH_TOKEN")
TWILIO_WHATSAPP_FROM = os.getenv("TWILIO_WHATSAPP_FROM")
OWNER_WHATSAPP_NUMBER = os.getenv("OWNER_WHATSAPP_NUMBER")


def is_whatsapp_configured():
    """Check if WhatsApp credentials are configured"""
    return all([
        TWILIO_ACCOUNT_SID,
        TWILIO_AUTH_TOKEN,
        TWILIO_WHATSAPP_FROM,
        OWNER_WHATSAPP_NUMBER
    ])


async def send_whatsapp_notification(booking_data: dict) -> dict:
    """
    Send WhatsApp notification to owner about new booking.
    Falls back to DEV MODE if credentials are missing.
    
    Returns:
        dict with 'success' and 'message' keys
    """
    message_body = f"""🎉 New Wedding Hall Booking!

👤 Name: {booking_data.get('name')}
📞 Phone: {booking_data.get('phone')}
📍 Place: {booking_data.get('place_name')}
📅 Date: {booking_data.get('date_of_booking')}
👥 Expected Guests: {booking_data.get('no_of_people')}

Please contact the customer to confirm the booking."""

    if not is_whatsapp_configured():
        print("=" * 50)
        print("DEV MODE: WhatsApp credentials not configured")
        print("Would have sent the following message:")
        print("-" * 50)
        print(message_body)
        print("=" * 50)
        return {
            "success": False,
            "message": "DEV MODE - WhatsApp not configured, message logged to console",
            "owner_notified": False
        }

    try:
        from twilio.rest import Client
        
        client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
        
        message = client.messages.create(
            body=message_body,
            from_=TWILIO_WHATSAPP_FROM,
            to=OWNER_WHATSAPP_NUMBER
        )
        
        print(f"WhatsApp notification sent successfully. SID: {message.sid}")
        return {
            "success": True,
            "message": "Owner notified via WhatsApp",
            "owner_notified": True,
            "message_sid": message.sid
        }
        
    except Exception as e:
        print(f"Failed to send WhatsApp notification: {str(e)}")
        return {
            "success": False,
            "message": f"Failed to send WhatsApp: {str(e)}",
            "owner_notified": False
        }
