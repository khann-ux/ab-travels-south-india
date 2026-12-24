// =============================================
// Photo Gallery Page Component
// =============================================

import React, { useState, useEffect } from 'react';
import '../../App.css';

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [selectedImg, setSelectedImg] = useState(null);

  const defaultGallery = [
    { id: 1, title: 'Luxury Fleet', category: 'fleet', image_url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80' },
    { id: 2, title: 'Innova Crysta Travel', category: 'tours', image_url: 'https://images.unsplash.com/photo-1606897597199-c4676443c5b8?auto=format&fit=crop&w=600&q=80' },
    { id: 3, title: 'Corporate Luxury Coach', category: 'fleet', image_url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80' },
    { id: 4, title: 'Himalayan Tour Ride', category: 'tours', image_url: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80' },
    { id: 5, title: 'Taj Mahal Guided Tour', category: 'tours', image_url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80' },
    { id: 6, title: 'Mercedes E-Class VIP', category: 'luxury', image_url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80' }
  ];

  useEffect(() => {
    fetch('/api/public/gallery')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) setImages(data);
        else setImages(defaultGallery);
      })
      .catch(() => setImages(defaultGallery));
  }, []);

  return (
    <div className="gallery-page section-padding" style={{ marginTop: '80px' }}>
      <div className="container">
        <div className="section-header">
          <h2>Photo Gallery</h2>
          <p>Peek inside our fleet models, executive transfers, custom travels, and holiday destinations.</p>
        </div>

        <div className="gallery-grid">
          {images.map(img => (
            <div key={img.id} className="gallery-item" onClick={() => setSelectedImg(img.image_url)}>
              <img src={img.image_url} alt={img.title || 'Gallery'} className="gallery-image" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox overlay modal */}
      {selectedImg && (
        <div
          style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.9)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', zIndex: 2000, cursor: 'pointer'
          }}
          onClick={() => setSelectedImg(null)}
        >
          <img src={selectedImg} alt="Lightbox view" style={{ maxWidth: '90%', maxHeight: '90%', borderRadius: '8px' }} />
        </div>
      )}
    </div>
  );
}
