import "./Navbar.css";
import logo from "../../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="CampusOne Logo" className="logo-img" />
        <span className="logo-text">hello@campusone.com</span>
      </div>

      <button className="contact-btn">Contact Us</button>
    </nav>
  );
}
