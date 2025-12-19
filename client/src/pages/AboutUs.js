import React, { useState, useEffect } from 'react';
import './AboutUs.css';

const AboutUs = () => {
    const [aboutData, setAboutData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAboutData();
    }, []);

    const fetchAboutData = async () => {
        try {
            const response = await fetch('/api/about');
            if (response.ok) {
                const data = await response.json();
                setAboutData(data);
            }
        } catch (error) {
            console.error('Error fetching about data:', error);
            // Use fallback data
            setAboutData({
                team: [
                    { image_url: '/api/placeholder/team/1', name: 'Team Member 1', title: 'Founder', description: 'Dedicated to making your wedding dreams come true.' },
                    { image_url: '/api/placeholder/team/2', name: 'Team Member 2', title: 'Event Manager', description: 'Expert in planning and executing flawless events.' },
                    { image_url: '/api/placeholder/team/3', name: 'Team Member 3', title: 'Decorator', description: 'Creating stunning visual experiences for your special day.' },
                ],
                bullet_points: [
                    'Spacious wedding halls accommodating up to 1000 guests',
                    'Modern amenities with traditional charm',
                    'Dedicated parking space for 200+ vehicles',
                    'In-house catering with vegetarian and non-vegetarian options',
                ],
                reviews: [
                    { name: 'Rajesh Kumar', rating: 5, message: 'Amazing venue! Our wedding was perfect thanks to the wonderful staff.' },
                    { name: 'Priya Sharma', rating: 5, message: 'Beautiful location and excellent service. Highly recommended!' },
                    { name: 'Amit Patel', rating: 4, message: 'Great experience overall. The food was delicious!' },
                    { name: 'Sunita Reddy', rating: 5, message: 'The decorations were stunning. Best wedding hall in the area.' },
                ],
            });
        } finally {
            setLoading(false);
        }
    };

    const renderStars = (rating) => {
        return '★'.repeat(rating) + '☆'.repeat(5 - rating);
    };

    if (loading) {
        return (
            <div className="about-page">
                <div className="loading-spinner">
                    <div className="spinner"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="about-page">
            {/* Page Heading */}
            <section className="about-header section">
                <div className="container text-center">
                    <h1>About Us</h1>
                </div>
            </section>

            {/* Team Section */}
            <section className="team-section section">
                <div className="container">
                    <div className="team-grid">
                        {aboutData?.team?.map((member, index) => (
                            <div key={index} className="team-card">
                                <div className="team-image">
                                    {member.image_url.startsWith('/api/placeholder') ? (
                                        <div className="team-placeholder">
                                            <span>👤</span>
                                        </div>
                                    ) : (
                                        <img src={member.image_url} alt={member.name} />
                                    )}
                                </div>
                                <h3 className="team-name">{member.name || 'Team Member'}</h3>
                                <p className="team-title">{member.title || 'Title Placeholder'}</p>
                                <p className="team-description">{member.description || 'Short description placeholder'}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bullet Points Section */}
            <section className="features-section section">
                <div className="container">
                    <h2 className="text-center">Why Choose Us</h2>
                    <ul className="features-list">
                        {aboutData?.bullet_points?.map((point, index) => (
                            <li key={index} className="feature-item">
                                <span className="feature-icon">✓</span>
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Reviews Section */}
            <section className="reviews-section section">
                <div className="container">
                    <h2 className="text-center">What Our Customers Say</h2>
                    <div className="reviews-grid">
                        {aboutData?.reviews?.map((review, index) => (
                            <div key={index} className="review-card">
                                <div className="review-stars">{renderStars(review.rating)}</div>
                                <p className="review-message">"{review.message}"</p>
                                <p className="review-author">- {review.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
