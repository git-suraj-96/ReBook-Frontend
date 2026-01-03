import "../Styles/Footer.css";
import {Link} from 'react-router-dom';

const Footer = () => {
  return (
    <>
      <footer className="footer-footer">
        <div className="footer-first-child">
          <h2>BookExchangeIndia</h2>
          <p>
            India most trusted platform for students to by sell, and donate old
            books, Join our community of 50,000+ students today.
          </p>
        </div>
        <div className="footer-second-child">
          <h2>Platform</h2>
          <Link style={{textDecoration: "none"}} to={'/'} ><p>Home</p></Link>
          <Link style={{textDecoration: "none"}} to={'/home/sellbook'}><p>Sell Books</p></Link>
          <Link style={{textDecoration: "none"}} to={'/home/collection/allbook'}><p>Buy Books</p></Link>
        </div>
        <div className="footer-third-child">
          <h2>Company</h2>
          <p>About us</p>
          <p>Contact</p>
          <p>Blog</p>
          <Link style={{textDecoration:"none"}} to={'/'}><p>Home</p></Link>
        </div>
        <div className="footer-fourth-child">
          <h2>Support</h2>
          <p>Help center</p>
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
        </div>
      </footer>
      <div className="end">
            <p>&copy; {new Date().getFullYear()} Book Exchange India. All rights reserved.</p>
      </div>
    </>
  );
};

export default Footer;
