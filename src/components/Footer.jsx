import { Link } from "react-router-dom";
import "../components/Footer.css"
function Footer() {
  return (
    <footer className="footer">

      <h2>CULTRE BOAT</h2>
      <p>Creative Culture. Bold Ideas.</p>

      <div className="footer-links">
       <Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to="/#contact">Contact</Link>
      </div>

      <p>© 2026 Cultre Boat. All rights reserved.</p>
    </footer>
  );
}
export default Footer;