import './PosterSection.css'
import conferencePoster from '../Conference.png'

function PosterSection() {
  return (
    <section className="poster-section">
      <div className="poster-container">
        <h2 className="poster-title">Affiche de la Conférence</h2>
        <div className="poster-wrapper">
          <img 
            src={conferencePoster} 
            alt="Affiche de la conférence sur les IST - Jeunesse et IST: Entre amour, risque et responsabilité" 
            className="poster-image"
          />
        </div>
      </div>
    </section>
  )
}

export default PosterSection

