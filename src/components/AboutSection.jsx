import './AboutSection.css'

function AboutSection() {
  return (
    <section className="about-section">
      <div className="about-container">
        <h2 className="about-title">À Propos de la Conférence</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Cette conférence aborde un sujet crucial pour la jeunesse : les Infections 
              Sexuellement Transmissibles (IST). Dans un contexte où l'amour, le risque 
              et la responsabilité s'entremêlent, il est essentiel de sensibiliser et 
              d'informer les jeunes sur ces enjeux de santé publique.
            </p>
            <p>
              L'événement vise à créer un espace de dialogue ouvert et constructif, 
              permettant aux participants d'acquérir des connaissances essentielles 
              sur la prévention, le dépistage et la prise en charge des IST.
            </p>
          </div>
          <div className="about-highlights">
            <div className="highlight-card">
              <div className="highlight-icon">💡</div>
              <h3>Sensibilisation</h3>
              <p>Comprendre les enjeux de santé publique</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🛡️</div>
              <h3>Prévention</h3>
              <p>Apprendre les moyens de protection</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🤝</div>
              <h3>Responsabilité</h3>
              <p>Promouvoir des comportements responsables</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection

