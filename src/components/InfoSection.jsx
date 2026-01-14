import './InfoSection.css'

function InfoSection() {
  return (
    <section className="info-section">
      <div className="info-container">
        <div className="info-card">
          <div className="info-icons">
            <div className="icon-wrapper">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2"/>
                <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2"/>
                <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2"/>
                <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2"/>
              </svg>
            </div>
            <div className="icon-wrapper">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                <polyline points="12 6 12 12 16 14" strokeWidth="2"/>
              </svg>
            </div>
          </div>
          <div className="info-content">
            <p className="info-date">17 JANVIER, 2026</p>
            <p className="info-time">10H00</p>
          </div>
        </div>
        <div className="info-image-placeholder">
          <div className="medical-icon">
            <svg viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="45" stroke="#1a3d0a" strokeWidth="3"/>
              <path d="M50 25 L50 75 M25 50 L75 50" stroke="#1a3d0a" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

export default InfoSection

