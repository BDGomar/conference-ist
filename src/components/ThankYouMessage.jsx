import './ThankYouMessage.css'

function ThankYouMessage() {
  return (
    <section className="thank-you-section">
      <div className="thank-you-container">
        <h2 className="thank-you-title">Un grand merci à tous !</h2>
        
        <div className="thank-you-content">
          <p className="thank-you-intro">
            La réussite de notre conférence « Jeunesse et Infections Sexuellement Transmissibles : entre amour, risque et responsabilité » n'aurait pas été possible sans l'implication de chacun.
          </p>

          <div className="thank-you-section-block">
            <h3 className="thank-you-subtitle">Nos Conférenciers</h3>
            <p className="thank-you-intro-text">
              Je tiens tout d'abord à remercier chaleureusement nos conférenciers :
            </p>
            <ul className="thank-you-list">
              <li>
                <strong>Pr. Charlemagne OUÉDRAOGO</strong>, professeur titulaire de Gynécologie-Obstétrique, ancien ministre de la Santé, pour sa vision éclairée et son expertise inestimable
              </li>
              <li>
                <strong>Mr. SANA</strong>, résident en urologie-andrologie, pour sa présentation claire et accessible
              </li>
              <li>
                <strong>Dr. DERA</strong>, Médecin de santé publique | Expert en Santé Sexuelle et Reproductive (SSR) | Spécialiste en Télémédecine & Santé Digitale | Formateur & Conseiller technique
              </li>
              <li>
                <strong>Mr. Jean Benjamin BADO</strong>, juriste, gestionnaire de projets, spécialiste en DSSR et consultant
              </li>
            </ul>
            <p className="thank-you-note">
              Vos paroles ont profondément marqué les participants et ont permis d'aborder des sujets essentiels avec justesse et humanité.
            </p>
          </div>

          <div className="thank-you-section-block">
            <h3 className="thank-you-subtitle">Notre Marraine</h3>
            <p>
              Un immense merci à notre marraine <strong>Mme NIAMÉ</strong>, pour sa présence, ses encouragements et son soutien précieux. Votre accompagnement a été une source d'inspiration pour moi et pour tout le comité.
            </p>
          </div>

          <div className="thank-you-section-block">
            <h3 className="thank-you-subtitle">Nos Partenaires</h3>
            <p className="thank-you-intro-text">Merci également à nos partenaires :</p>
            <ul className="thank-you-list">
              <li>
                <strong>CNLS-IST</strong> : pour son engagement dans la prévention et la lutte contre les infections sexuellement transmissibles
              </li>
              <li>
                <strong>ABBEF</strong> : pour son accompagnement dans la sensibilisation et l'éducation à la santé sexuelle et reproductive
              </li>
              <li>
                <strong>Sucre Salé</strong> : spécialiste des produits pour adultes (sextoys, lubrifiants, huiles de massage, nuisettes, savons et gommages naturels). <span className="contact-info">Tél : +226 73 18 47 67</span>
              </li>
              <li>
                <strong>Digit Group</strong> : solutions numériques et accompagnement des organisations dans leur transformation digitale. <span className="contact-info">Tél : +226 65 50 30 39 / 04 71 52 84</span>
              </li>
              <li>
                <strong>Éclat Pub</strong> : régie publicitaire et agence de communication, spécialisée dans la visibilité et la personnalisation de supports publicitaires. <span className="contact-info">Tél : +226 78 28 22 92</span>
              </li>
              <li>
                <strong>Entreprise de Georges Zinsonni</strong> : personnalisation de t-shirts, casquettes et accessoires. <span className="contact-info">Tél : +226 70 78 17 74</span>
              </li>
              <li>
                <strong>Juste NOUDJIHEO MBAINAISSEM</strong> : photographe couvrant divers événements en photo et vidéo. <span className="contact-info">Tél : +226 54 98 67 31</span>
              </li>
            </ul>
          </div>

          <div className="thank-you-section-block">
            <h3 className="thank-you-subtitle">L'Université de l'Unité Africaine</h3>
            <p>
              Et un grand merci à l'<strong>Université de l'Unité Africaine (ex-IAM)</strong>, pour avoir cru en ce projet et nous avoir permis de le réaliser dans les meilleures conditions. Votre engagement envers la jeunesse est exemplaire.
            </p>
          </div>

          <div className="thank-you-section-block">
            <h3 className="thank-you-subtitle">Mon Comité et Mes Proches</h3>
            <p>
              Enfin, je souhaite exprimer ma profonde gratitude à mon comité et à mes proches, pour leur soutien constant, leur énergie et leur confiance. Chacun de vous a contribué à faire de cette journée un moment inoubliable.
            </p>
          </div>

          <div className="thank-you-closing">
            <p className="thank-you-final">
              Cette conférence a été une aventure humaine exceptionnelle, et je suis honorée d'avoir pu la partager avec vous tous. Merci du fond du cœur pour votre confiance, votre présence et votre soutien.
            </p>
            <div className="thank-you-signature">
              <p className="signature-name">Deborah Rouamba</p>
              <p className="signature-title">1ère dauphine Miss UA 2025</p>
              <p className="signature-role">Comité d'organisation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ThankYouMessage

