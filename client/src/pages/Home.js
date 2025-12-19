import React, { useState, useEffect } from 'react';
import Carousel from '../components/Carousel';
import './Home.css';

const Home = () => {
    const [slides, setSlides] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSlides();
    }, []);

    const fetchSlides = async () => {
        try {
            const response = await fetch('/api/slides');
            if (response.ok) {
                const data = await response.json();
                setSlides(data);
            }
        } catch (error) {
            console.error('Error fetching slides:', error);
            // Use fallback placeholder slides
            setSlides([
                { image_url: '/api/placeholder/slide/1', title: 'Welcome to Our Wedding Hall' },
                { image_url: '/api/placeholder/slide/2', title: 'Beautiful Venues' },
                { image_url: '/api/placeholder/slide/3', title: 'Perfect Celebrations' },
                { image_url: '/api/placeholder/slide/4', title: 'Memorable Moments' },
                { image_url: '/api/placeholder/slide/5', title: 'Your Dream Wedding' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="home-page">
            {/* Hero Section with Carousel */}
            <section className="hero-section">
                {loading ? (
                    <div className="loading-spinner">
                        <div className="spinner"></div>
                    </div>
                ) : (
                    <Carousel slides={slides} />
                )}
            </section>

            {/* Home Page Heading */}
            <section className="home-heading section">
                <div className="container text-center">
                    <h1>Home Page</h1>
                    <p className="home-subtitle">
                        Welcome to Kulkarni Kalyana Mantapa - Your Perfect Wedding Destination
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Home;
