import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-info">
            <h3 className="footer-title">Contactez-nous</h3>
            <p className="footer-text">
              Pour plus d'informations sur la conférence, n'hésitez pas à nous contacter.
            </p>
          </div>
          <div className="footer-contact">
            <div className="contact-item">
              <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="contact-details">
                <a href="tel:+22652486623" className="contact-link">+226 52486623</a>
                <span className="contact-separator">/</span>
                <a href="tel:+22655814162" className="contact-link">+226 55814162</a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2026 Université de l'Unité Africaine - Tous droits réservés
          </p>
          <p className="footer-credit">
            Site conçu et développé par{' '}
            <a 
              href="https://digitgroup.site" 
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-credit-link"
            >
              Digit Group
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

