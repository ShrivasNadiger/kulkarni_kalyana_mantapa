import React, { useState } from 'react';
import './BookNow.css';

const BookNow = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        place_name: '',
        date_of_booking: '',
        no_of_people: ''
    });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/[^0-9]/g, ''))) {
            newErrors.phone = 'Please enter a valid 10-digit phone number';
        }

        if (!formData.place_name.trim()) {
            newErrors.place_name = 'Place name is required';
        }

        if (!formData.date_of_booking) {
            newErrors.date_of_booking = 'Date of function is required';
        } else {
            const selectedDate = new Date(formData.date_of_booking);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                newErrors.date_of_booking = 'Please select a future date';
            }
        }

        if (!formData.no_of_people) {
            newErrors.no_of_people = 'Number of people is required';
        } else if (parseInt(formData.no_of_people) <= 0) {
            newErrors.no_of_people = 'Please enter a valid number';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) return;

        setSubmitting(true);
        setSubmitMessage({ type: '', text: '' });

        try {
            const response = await fetch('/api/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...formData,
                    no_of_people: parseInt(formData.no_of_people)
                }),
            });

            if (response.ok) {
                setSubmitMessage({
                    type: 'success',
                    text: 'Booking submitted successfully! We will contact you shortly to confirm.'
                });
                // Reset form
                setFormData({
                    name: '',
                    phone: '',
                    place_name: '',
                    date_of_booking: '',
                    no_of_people: ''
                });
            } else {
                setSubmitMessage({
                    type: 'error',
                    text: 'Failed to submit booking. Please try again.'
                });
            }
        } catch (error) {
            console.error('Error submitting booking:', error);
            setSubmitMessage({
                type: 'error',
                text: 'Failed to submit booking. Please try again.'
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="book-now-page">
            {/* Page Header */}
            <section className="book-header section">
                <div className="container text-center">
                    <h1>Book Now</h1>
                    <p>Reserve your special day with us</p>
                </div>
            </section>

            {/* Booking Form */}
            <section className="booking-form-section section">
                <div className="container">
                    <form className="booking-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                className={errors.name ? 'error' : ''}
                            />
                            {errors.name && <span className="error-text">{errors.name}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">Phone Number</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter your phone number"
                                className={errors.phone ? 'error' : ''}
                            />
                            {errors.phone && <span className="error-text">{errors.phone}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="place_name">Place Name</label>
                            <input
                                type="text"
                                id="place_name"
                                name="place_name"
                                value={formData.place_name}
                                onChange={handleChange}
                                placeholder="e.g., Guttal, Negluru"
                                className={errors.place_name ? 'error' : ''}
                            />
                            {errors.place_name && <span className="error-text">{errors.place_name}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="date_of_booking">Date of Function</label>
                            <input
                                type="date"
                                id="date_of_booking"
                                name="date_of_booking"
                                value={formData.date_of_booking}
                                onChange={handleChange}
                                className={errors.date_of_booking ? 'error' : ''}
                            />
                            {errors.date_of_booking && <span className="error-text">{errors.date_of_booking}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="no_of_people">Number of People Expected</label>
                            <input
                                type="number"
                                id="no_of_people"
                                name="no_of_people"
                                value={formData.no_of_people}
                                onChange={handleChange}
                                placeholder="Enter expected number of guests"
                                min="1"
                                className={errors.no_of_people ? 'error' : ''}
                            />
                            {errors.no_of_people && <span className="error-text">{errors.no_of_people}</span>}
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary submit-btn"
                            disabled={submitting}
                        >
                            {submitting ? 'Submitting...' : 'Book'}
                        </button>

                        {submitMessage.text && (
                            <div className={`submit-message ${submitMessage.type}`}>
                                {submitMessage.text}
                            </div>
                        )}
                    </form>
                </div>
            </section>
        </div>
    );
};

export default BookNow;
