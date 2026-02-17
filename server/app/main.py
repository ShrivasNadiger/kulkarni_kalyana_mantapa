"""
Wedding Hall Booking System - FastAPI Backend
Main application entry point with routes and data seeding
"""
import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv

from app.db import connect_to_mongo, close_mongo_connection, get_database
from app.routes import slides, about, gallery, bookings, contact

load_dotenv()

# Upload directory
UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

ASSETS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "assets")
os.makedirs(ASSETS_DIR, exist_ok=True)




async def seed_initial_data():
    """Seed placeholder data on first run"""
    db = get_database()
    
    # Seed slides if empty
    slides_count = await db.slides.count_documents({})
    if slides_count == 0:
        slides_data = [
            {"image_url": "/api/placeholder/slide/1", "title": "Welcome to Our Wedding Hall", "order": 1},
            {"image_url": "/api/placeholder/slide/2", "title": "Beautiful Venues", "order": 2},
            {"image_url": "/api/placeholder/slide/3", "title": "Perfect Celebrations", "order": 3},
            {"image_url": "/api/placeholder/slide/4", "title": "Memorable Moments", "order": 4},
            {"image_url": "/api/placeholder/slide/5", "title": "Your Dream Wedding", "order": 5},
        ]
        await db.slides.insert_many(slides_data)
        print("Seeded slides data")
    
    # Seed about if empty
    about_count = await db.about.count_documents({})
    if about_count == 0:
        about_data = {
            "team": [
                {
                    "image_url": "/api/placeholder/team/1",
                    "name": "Team Member 1",
                    "title": "Founder",
                    "description": "Dedicated to making your wedding dreams come true."
                },
                {
                    "image_url": "/api/placeholder/team/2",
                    "name": "Team Member 2",
                    "title": "Event Manager",
                    "description": "Expert in planning and executing flawless events."
                },
                {
                    "image_url": "/api/placeholder/team/3",
                    "name": "Team Member 3",
                    "title": "Decorator",
                    "description": "Creating stunning visual experiences for your special day."
                }
            ],
            "bullet_points": [
                "Spacious wedding halls accommodating up to 1000 guests",
                "Modern amenities with traditional charm",
                "Dedicated parking space for 200+ vehicles",
                "In-house catering with vegetarian and non-vegetarian options",
                "Professional event management team",
                "Customizable decoration packages",
                "Climate-controlled indoor spaces",
                "Beautiful outdoor lawn for ceremonies"
            ],
            "reviews": [
                {
                    "name": "Rajesh Kumar",
                    "rating": 5,
                    "message": "Amazing venue! Our wedding was perfect thanks to the wonderful staff.",
                    "date": "2024-01-15"
                },
                {
                    "name": "Priya Sharma",
                    "rating": 5,
                    "message": "Beautiful location and excellent service. Highly recommended!",
                    "date": "2024-02-20"
                },
                {
                    "name": "Amit Patel",
                    "rating": 4,
                    "message": "Great experience overall. The food was delicious!",
                    "date": "2024-03-10"
                },
                {
                    "name": "Sunita Reddy",
                    "rating": 5,
                    "message": "The decorations were stunning. Best wedding hall in the area.",
                    "date": "2024-04-05"
                },
                {
                    "name": "Vikram Singh",
                    "rating": 5,
                    "message": "Professional staff and beautiful venue. Made our day special!",
                    "date": "2024-05-12"
                }
            ]
        }
        await db.about.insert_one(about_data)
        print("Seeded about data")
    
    # Seed gallery if empty
    gallery_count = await db.gallery.count_documents({})
    if gallery_count == 0:
        categories = ["Stage", "Rooms", "Wedding Halls", "Dining Hall", "Function Hall"]
        gallery_data = []
        for category in categories:
            for i in range(1, 5):
                gallery_data.append({
                    "image_url": f"/api/placeholder/gallery/{category.lower().replace(' ', '_')}/{i}",
                    "category": category,
                    "uploader_name": "Admin",
                    "filename": f"{category.lower().replace(' ', '_')}_{i}.jpg"
                })
        await db.gallery.insert_many(gallery_data)
        print("Seeded gallery data")
    
    # Seed contact if empty
    contact_count = await db.contact_info.count_documents({})
    if contact_count == 0:
        contact_data = {
            "phone": "+91 98765 43210",
            "email": "contact@kulkarnikalyanamantapa.com",
            "instagram": "@kulkarni_kalyana_mantapa",
            "location": "Hubli, Karnataka",
            "address": "123, Wedding Hall Road, Near City Center, Hubli, Karnataka - 580001",
            "google_maps_link": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.4567!2d75.1240!3d15.3647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDIxJzUzLCIgN07CsDQyJzI0LCIgRQ!5e0!3m2!1sen!2sin!4v1234567890"
        }
        await db.contact_info.insert_one(contact_data)
        print("Seeded contact data")


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan handler"""
    # Startup
    await connect_to_mongo()
    await seed_initial_data()
    yield
    # Shutdown
    await close_mongo_connection()


# Create FastAPI app
app = FastAPI(
    title="Wedding Hall Booking System",
    description="API for Kulkarni Kalyana Mantapa wedding hall booking",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for uploads
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")
app.mount("/assets", StaticFiles(directory=ASSETS_DIR), name="assets")
# Include routers
app.include_router(slides.router)
app.include_router(about.router)
app.include_router(gallery.router)
app.include_router(bookings.router)
app.include_router(contact.router)


# Placeholder image endpoint for development
@app.get("/api/placeholder/{path:path}")
async def placeholder_image(path: str):
    """Return placeholder image info for development"""
    return {
        "placeholder": True,
        "path": path,
        "message": "This is a placeholder. Replace with actual images.",
        "suggested_size": "800x600"
    }
