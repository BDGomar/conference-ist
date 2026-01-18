import './SpeakersSection.css'

function SpeakersSection() {
  const speakers = [
    {
      id: 1,
      name: "Pr. Charlemagne OUÉDRAOGO",
      title: "Professeur titulaire de Gynécologie-Obstétrique",
      subtitle: "Ancien ministre de la Santé",
      photo: "/speakers/ouedraogo.jpg",
      description: "Vision éclairée et expertise inestimable"
    },
    {
      id: 2,
      name: "Mr. SANA",
      title: "Résident en urologie-andrologie",
      photo: "/speakers/sana.jpg",
      description: "Présentation claire et accessible"
    },
    {
      id: 3,
      name: "Dr. DERA",
      title: "Médecin de santé publique",
      subtitle: "Expert en Santé Sexuelle et Reproductive (SSR) | Spécialiste en Télémédecine & Santé Digitale | Formateur & Conseiller technique",
      photo: "/speakers/dera.jpg",
      description: "Expertise en santé publique et SSR"
    },
    {
      id: 4,
      name: "Mr. Jean Benjamin BADO",
      title: "Juriste, gestionnaire de projets",
      subtitle: "Spécialiste en DSSR et consultant",
      photo: "/speakers/bado.jpg",
      description: "Expertise juridique et gestion de projets"
    }
  ]

  const marraine = {
    name: "Mme NIAMÉ",
    title: "Marraine de la conférence",
    photo: "/speakers/niamie.jpg",
    description: "Pour sa présence, ses encouragements et son soutien précieux"
  }

  return (
    <section className="speakers-section">
      <div className="speakers-container">
        <h2 className="speakers-title">Nos Conférenciers</h2>
        <p className="speakers-description">
          Découvrez les experts qui ont partagé leur savoir et leur expérience lors de cette conférence.
        </p>
        
        {/* Section Marraine */}
        <div className="marraine-section">
          <div className="marraine-card">
            <div className="marraine-photo-wrapper">
              <img 
                src={marraine.photo} 
                alt={marraine.name}
                className="marraine-photo"
                onError={(e) => {
                  e.target.src = '/favicon.png'
                  e.target.style.opacity = '0.3'
                }}
              />
            </div>
            <div className="marraine-info">
              <div className="marraine-badge">Marraine</div>
              <h3 className="marraine-name">{marraine.name}</h3>
              <p className="marraine-title">{marraine.title}</p>
              <p className="marraine-description">{marraine.description}</p>
            </div>
          </div>
        </div>

        <div className="speakers-grid">
          {speakers.map((speaker) => (
            <div key={speaker.id} className="speaker-card">
              <div className="speaker-photo-wrapper">
                <img 
                  src={speaker.photo} 
                  alt={speaker.name}
                  className="speaker-photo"
                  onError={(e) => {
                    e.target.src = '/favicon.png' // Image de fallback si la photo n'existe pas
                    e.target.style.opacity = '0.3'
                  }}
                />
              </div>
              <div className="speaker-info">
                <h3 className="speaker-name">{speaker.name}</h3>
                <p className="speaker-title">{speaker.title}</p>
                {speaker.subtitle && (
                  <p className="speaker-subtitle">{speaker.subtitle}</p>
                )}
                {speaker.description && (
                  <p className="speaker-description">{speaker.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SpeakersSection

