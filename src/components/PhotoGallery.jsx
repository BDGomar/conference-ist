import './PhotoGallery.css'
import { useState } from 'react'

// Import de toutes les images du dossier compressed
const photoModules = import.meta.glob('../compressed/*.jpg', { eager: true })

// Extraction des chemins des photos et tri par nom
const photos = Object.keys(photoModules)
  .map(path => ({
    path: path,
    url: photoModules[path].default || photoModules[path],
    filename: path.split('/').pop()
  }))
  .sort((a, b) => a.filename.localeCompare(b.filename))

function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  const handleDownload = (photo, event) => {
    event.stopPropagation()
    const link = document.createElement('a')
    link.href = photo.url
    link.download = photo.filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const openLightbox = (photo) => {
    setSelectedPhoto(photo)
  }

  const closeLightbox = () => {
    setSelectedPhoto(null)
  }

  return (
    <section className="photo-gallery-section">
      <div className="photo-gallery-container">
        <h2 className="photo-gallery-title">Photos de l'Activité</h2>
        <p className="photo-gallery-description">
          Découvrez les moments marquants de notre conférence. Cliquez sur une photo pour l'agrandir ou utilisez le bouton de téléchargement pour la sauvegarder.
        </p>
        <div className="photo-grid">
          {photos.map((photo, index) => (
            <div key={index} className="photo-item">
              <div className="photo-wrapper" onClick={() => openLightbox(photo)}>
                <img 
                  src={photo.url} 
                  alt={`Photo ${index + 1} de l'activité - ${photo.filename}`}
                  className="photo-image"
                  loading="lazy"
                />
                <div className="photo-overlay">
                  <button 
                    className="download-button"
                    onClick={(e) => handleDownload(photo, e)}
                    aria-label={`Télécharger ${photo.filename}`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <div className="lightbox" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Fermer">
              ×
            </button>
            <img 
              src={selectedPhoto.url} 
              alt={`Photo agrandie - ${selectedPhoto.filename}`}
              className="lightbox-image"
            />
            <div className="lightbox-actions">
              <button 
                className="lightbox-download"
                onClick={(e) => {
                  handleDownload(selectedPhoto, e)
                  closeLightbox()
                }}
              >
                Télécharger cette photo
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default PhotoGallery

