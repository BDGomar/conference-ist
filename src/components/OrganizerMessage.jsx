import './OrganizerMessage.css'

function OrganizerMessage() {
  return (
    <section className="organizer-message-section">
      <div className="organizer-message-container">
        <h2 className="organizer-message-title">Mot de l'Organisatrice</h2>
        <div className="organizer-content">
          <div className="organizer-photo-wrapper">
            <img 
              src="/organizer-photo.jpg" 
              alt="Deborah Rouamba - 1ère Dauphine Miss UA 2025"
              className="organizer-photo"
            />
          </div>
          <div className="organizer-text">
            <h3 className="organizer-name">Deborah Rouamba – 1ère Dauphine Miss UA 2025</h3>
            <div className="organizer-message">
              <p>
                Pour moi, cette distinction représente bien plus qu'un simple titre. Elle incarne la force de croire en mes rêves, même en silence, et le courage de leur donner vie à travers des actions concrètes.
              </p>
              <p>
                J'ai choisi de mettre mon engagement et ma voix au service de la jeunesse, notamment à travers la sensibilisation à la santé sexuelle et reproductive et la promotion de l'éducation. Cette première conférence marque un premier pas, discret mais sincère, vers de grandes choses à venir, des actions porteuses d'espoir, de sens et d'impact pour ma communauté.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OrganizerMessage

