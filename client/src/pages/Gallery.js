import React, { useState, useEffect, useRef } from 'react';
import './Gallery.css';

const Gallery = () => {
    const [images, setImages] = useState([]);
    const [activeCategory, setActiveCategory] = useState('Stage');
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [uploadMessage, setUploadMessage] = useState('');
    const fileInputRef = useRef(null);

    const categories = ['Stage', 'Rooms', 'Wedding Halls', 'Dining Hall', 'Function Hall'];

    useEffect(() => {
        fetchImages(activeCategory);
    }, [activeCategory]);

    const fetchImages = async (category) => {
        setLoading(true);
        try {
            const response = await fetch(`/api/gallery?category=${encodeURIComponent(category)}`);
            if (response.ok) {
                const data = await response.json();
                setImages(data);
            }
        } catch (error) {
            console.error('Error fetching gallery:', error);
            // Use fallback placeholder images
            setImages(Array(4).fill(null).map((_, i) => ({
                image_url: `/api/placeholder/gallery/${category.toLowerCase().replace(' ', '_')}/${i + 1}`,
                category: category,
                _id: `placeholder-${i}`
            })));
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryClick = (category) => {
        setActiveCategory(category);
        setUploadMessage('');
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        setUploadMessage('');

        const formData = new FormData();
        formData.append('file', file);
        formData.append('category', 'Function Hall');
        formData.append('uploader_name', 'Guest');

        try {
            const response = await fetch('/api/gallery', {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                setUploadMessage('Image uploaded successfully! It will appear under Function Hall.');
                // Refresh Function Hall if currently viewing it
                if (activeCategory === 'Function Hall') {
                    fetchImages('Function Hall');
                } else {
                    setActiveCategory('Function Hall');
                }
            } else {
                setUploadMessage('Failed to upload image. Please try again.');
            }
        } catch (error) {
            console.error('Error uploading image:', error);
            setUploadMessage('Failed to upload image. Please try again.');
        } finally {
            setUploading(false);
            // Reset file input
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    return (
        <div className="gallery-page">
            {/* Page Header */}
            <section className="gallery-header section">
                <div className="container text-center">
                    <h1>Gallery</h1>
                </div>
            </section>

            {/* Category Filters */}
            <section className="category-filters">
                <div className="container">
                    <div className="filter-buttons">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                                onClick={() => handleCategoryClick(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Image Grid */}
            <section className="gallery-grid-section section">
                <div className="container">
                    {loading ? (
                        <div className="loading-spinner">
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <div className="gallery-grid">
                            {images.map((image, index) => (
                                <div key={image._id || index} className="gallery-item">
                                    {image.image_url.startsWith('/api/placeholder') ? (
                                        <div className="gallery-placeholder">
                                            <span className="placeholder-icon">📷</span>
                                            <p>{activeCategory} Image {index + 1}</p>
                                        </div>
                                    ) : (
                                        <img
                                            src={image.image_url}
                                            alt={`${activeCategory} ${index + 1}`}
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.parentElement.innerHTML = `
                          <div class="gallery-placeholder">
                            <span class="placeholder-icon">📷</span>
                            <p>${activeCategory} Image ${index + 1}</p>
                          </div>
                        `;
                                            }}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Upload Section */}
            <section className="upload-section section">
                <div className="container text-center">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        style={{ display: 'none' }}
                    />
                    <button
                        className="btn btn-primary upload-btn"
                        onClick={handleUploadClick}
                        disabled={uploading}
                    >
                        {uploading ? 'Uploading...' : 'Add your image as memory in our page'}
                    </button>
                    {uploadMessage && (
                        <p className={`upload-message ${uploadMessage.includes('success') ? 'success' : 'error'}`}>
                            {uploadMessage}
                        </p>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Gallery;
