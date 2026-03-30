import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section footer-logos">
          <div className="logos-grid">
            <img src="footer/rectologo.png" alt="Recto Logo" className="footer-logo" />
            <img src="footer/depedquezon.png" alt="DepED Quezon" className="footer-logo" />
            <img src="footer/bagongpilipinas.png" alt="Bagong Pilipinas" className="footer-logo" />
            <img src="footer/schoolseal.png" alt="School Seal" className="footer-logo" />
          </div>
        </div>

        <div className="footer-section footer-facilities">
          <h3>Our facilities</h3>
          <ul>
            <li><a href="#">Speech Laboratory</a></li>
            <li><a href="#">Computer Laboratories</a></li>
            <li><a href="#">Covered Court</a></li>
            <li><a href="#">Auditorium</a></li>
            <li><a href="#">Canteen</a></li>
          </ul>
        </div>

        <div className="footer-section footer-contact">
          <h3>Contact Us</h3>
          <h4>RECTO MEMORIAL NATIONAL HIGH SCHOOL</h4>
          <p className="address">X85C+R5C, Tiaong, Quezon Province</p>
          <p className="phone">0949 995 1769</p>
          <div className="social-icons">
            <a href="https://www.facebook.com/TheRectorianPress" target="_blank" rel="noopener noreferrer" title="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://mail.google.com" target="_blank" rel="noopener noreferrer" title="Gmail">
              <i className="fas fa-envelope"></i>
            </a>
            <a href="https://maps.google.com/?q=X85C+R5C,+Tiaong,+Quezon+Province" target="_blank" rel="noopener noreferrer" title="Google Maps">
              <i className="fas fa-location-dot"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy;2026 All Rights Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
