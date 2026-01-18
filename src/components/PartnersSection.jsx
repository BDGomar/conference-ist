import './PartnersSection.css'
import digitGroupLogo from '../DigitGroup.png'

function PartnersSection() {
  const partners = [
    {
      id: 1,
      name: "Digit Group",
      logo: digitGroupLogo,
      url: "https://digitgroup.site",
      alt: "Digit Group - Partenaire"
    },
    {
      id: 2,
      name: "Partenaire 1",
      logo: "/partenaires/partenaire1.jpeg",
      alt: "Partenaire"
    },
    {
      id: 3,
      name: "Partenaire 2",
      logo: "/partenaires/partenaire2.jpeg",
      alt: "Partenaire"
    }
  ]

  return (
    <section className="partners-section">
      <div className="partners-container">
        <h2 className="partners-title">Nos Partenaires</h2>
        <div className="partners-grid">
          {partners.map((partner) => (
            <div key={partner.id} className="partner-card">
              {partner.url ? (
                <a 
                  href={partner.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="partner-link"
                >
                  <img 
                    src={partner.logo} 
                    alt={partner.alt} 
                    className="partner-logo"
                  />
                </a>
              ) : (
                <div className="partner-link">
                  <img 
                    src={partner.logo} 
                    alt={partner.alt} 
                    className="partner-logo"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PartnersSection

