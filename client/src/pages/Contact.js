import React, { useState, useEffect } from 'react';
import './Contact.css';

const Contact = () => {
    const [contactData, setContactData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchContactData();
    }, []);

    const fetchContactData = async () => {
        try {
            const response = await fetch('/api/contact');
            if (response.ok) {
                const data = await response.json();
                setContactData(data);
            }
        } catch (error) {
            console.error('Error fetching contact data:', error);
            // Use fallback data
            setContactData({
                phone: '+91 98765 43210',
                email: 'contact@kulkarnikalyanamantapa.com',
                instagram: '@kulkarni_kalyana_mantapa',
                location: 'Hubli, Karnataka',
                address: '123, Wedding Hall Road, Near City Center, Hubli, Karnataka - 580001',
                google_maps_link: ''
            });
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="contact-page">
                <div className="loading-spinner">
                    <div className="spinner"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="contact-page">
            {/* Page Header */}
            <section className="contact-header section">
                <div className="container text-center">
                    <h1>Contact Us</h1>
                    <p>We'd love to hear from you</p>
                </div>
            </section>

            {/* Contact Cards */}
            <section className="contact-cards-section section">
                <div className="container">
                    <div className="contact-grid">
                        {/* Phone Card */}
                        <div className="contact-card">
                            <div className="contact-icon">📞</div>
                            <h3>Phone</h3>
                            <p>{contactData?.phone || 'Phone number placeholder'}</p>
                        </div>

                        {/* Email Card */}
                        <div className="contact-card">
                            <div className="contact-icon">✉️</div>
                            <h3>Gmail</h3>
                            <p>{contactData?.email || 'email@placeholder.com'}</p>
                        </div>

                        {/* Instagram Card */}
                        <div className="contact-card">
                            <div className="contact-icon">📸</div>
                            <h3>Instagram</h3>
                            <p>{contactData?.instagram || '@instagram_placeholder'}</p>
                        </div>

                        {/* Location Card */}
                        <div className="contact-card">
                            <div className="contact-icon">📍</div>
                            <h3>Location</h3>
                            <p>{contactData?.location || 'Location placeholder'}</p>
                        </div>

                        {/* Address Card */}
                        <div className="contact-card wide">
                            <div className="contact-icon">🏛️</div>
                            <h3>Address</h3>
                            <p>{contactData?.address || 'Full address placeholder'}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="map-section section">
                <div className="container">
                    <h2 className="text-center">Find Us</h2>
                    <div className="map-container">
                        {contactData?.google_maps_link ? (
                            <iframe
                                src={contactData.google_maps_link}
                                width="100%"
                                height="400"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Wedding Hall Location"
                            ></iframe>
                        ) : (
                            <div className="map-placeholder">
                                <div className="map-placeholder-content">
                                    <span className="map-icon">🗺️</span>
                                    <p>Google Maps will be displayed here</p>
                                    <p className="map-subtext">Map link not configured yet</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
