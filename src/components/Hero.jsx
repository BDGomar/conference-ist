import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="bg-shape bg-shape-1"></div>
        <div className="bg-shape bg-shape-2"></div>
        <div className="bg-face bg-face-1"></div>
        <div className="bg-face bg-face-2"></div>
      </div>
      <div className="hero-content">
        <h1 className="hero-title">CONFÉRENCE</h1>
        <div className="theme-section">
          <h2 className="theme-label">THÈME:</h2>
          <div className="theme-box">
            <p className="theme-text">
              Jeunesse et IST: « Entre amour, risque et responsabilité »
            </p>
          </div>
        </div>
        <div className="gratuit-badge">GRATUIT</div>
      </div>
    </section>
  )
}

export default Hero

