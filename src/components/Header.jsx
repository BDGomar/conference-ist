import './Header.css'
import universityLogo from '../IAM.jpeg'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <img 
            src={universityLogo} 
            alt="Logo Université de l'Unité Africaine - Label de Réussite" 
            className="university-logo"
          />
        </div>
        <div className="header-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>
    </header>
  )
}

export default Header

