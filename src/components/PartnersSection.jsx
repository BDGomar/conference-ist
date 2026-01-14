import './PartnersSection.css'
import digitGroupLogo from '../DigitGroup.png'

function PartnersSection() {
  return (
    <section className="partners-section">
      <div className="partners-container">
        <h2 className="partners-title">Nos Partenaires</h2>
        <div className="partners-grid">
          <div className="partner-card">
            <a 
              href="https://digitgroup.site" 
              target="_blank" 
              rel="noopener noreferrer"
              className="partner-link"
            >
              <img 
                src={digitGroupLogo} 
                alt="Digit Group - Partenaire" 
                className="partner-logo"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PartnersSection

