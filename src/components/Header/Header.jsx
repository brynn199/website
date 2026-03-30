import './Header.css';

function Header() {
  return (
    <header className="main-header">
      <div className="header-content">
        <div className="brand-section">
          <div className="vertical-divider"></div>
          <h1 className="school-name">
            Recto Memorial National High School
          </h1>
        </div>

        <div className="contact-info">
          <div className="contact-item">
            <div className="icon-circle"><i className="fa fa-phone"></i></div>
            <div className="contact-text">
              <span className="label">Phone Number :</span>
              <span className="value">0949-995-1769</span>
            </div>
          </div>
          <div className="contact-item">
            <div className="icon-circle"><i className="fa fa-envelope"></i></div>
            <div className="contact-text">
              <span className="label">Email Address :</span>
              <span className="value">rectomns301380@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
