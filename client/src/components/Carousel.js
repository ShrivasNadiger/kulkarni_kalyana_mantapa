import React, { useState, useEffect, useCallback } from 'react';
import './Carousel.css';


const Carousel = ({ slides }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const API_BASE = process.env.REACT_APP_API_BASE_URL;


    const nextSlide = useCallback(() => {
        setCurrentIndex((prevIndex) =>
            prevIndex === slides.length - 1 ? 0 : prevIndex + 1
        );
    }, [slides.length]);

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? slides.length - 1 : prevIndex - 1
        );
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    // Auto-slide functionality
    useEffect(() => {
        if (!isAutoPlaying || slides.length === 0) return;

        const interval = setInterval(() => {
            nextSlide();
        }, 6000);

        return () => clearInterval(interval);
    }, [isAutoPlaying, slides.length, nextSlide]);

    // Pause auto-play on hover
    const handleMouseEnter = () => setIsAutoPlaying(false);
    const handleMouseLeave = () => setIsAutoPlaying(true);

    if (slides.length === 0) {
        return (
            <div className="carousel-placeholder">
                <p>Loading slides...</p>
            </div>
        );
    }

    return (
        <div
            className="carousel"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Slides Container */}
            <div className="carousel-slides">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`carousel-slide ${index === currentIndex ? 'active' : ''}`}
                    >
                        {slide.image_url.startsWith('/api/placeholder') ? (
                            <div className="placeholder-image">
                                <div className="placeholder-content">
                                    <span className="placeholder-icon">🏛️</span>
                                    <h3>{slide.title || `Slide ${index + 1}`}</h3>
                                    <p>slides of motion templates that will be created after now just add placeholders of 5 slides</p>
                                </div>
                            </div>
                        ) : (
                            <img src={`${API_BASE}${slide.image_url}`} alt={slide.title || `Slide ${index + 1}`} />
                        )}
                        {/* {slide.title && !slide.image_url.startsWith('/api/placeholder') && (
                            <div className="slide-caption">
                                <h3>{slide.title}</h3>
                            </div>
                        )} */}
                    </div>
                ))}
            </div>

            {/* Navigation Arrows */}
            <button className="carousel-arrow carousel-arrow-left" onClick={prevSlide} aria-label="Previous slide">
                <span>&#10094;</span>
            </button>
            <button className="carousel-arrow carousel-arrow-right" onClick={nextSlide} aria-label="Next slide">
                <span>&#10095;</span>
            </button>

            {/* Dot Indicators */}
            <div className="carousel-dots">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Carousel;
