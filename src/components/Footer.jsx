import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>ABC Public School</h3>
          <p>Helping every learner discover their strengths and build a bright future through knowledge, kindness and confidence.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/about">About us</Link>
          <Link to="/academics">Academics</Link>
          <Link to="/facilities">Facilities</Link>
          <Link to="/gallery">Gallery</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>Model Town, Your City, Punjab, India</p>
          <p>+91 98765 43210</p>
          <p>info@abcschool.edu.in</p>
        </div>
      </div>
      <div className="copyright">© {new Date().getFullYear()} ABC Public School. All rights reserved.</div>
    </footer>
  );
}

export default Footer;
