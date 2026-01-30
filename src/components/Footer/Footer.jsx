import react from 'react';
import './Footer.css';
// import logo from '../../assets/logo.png';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-logo">
                    {/* <img src={logo} alt="Cofind Logo" /> */}
                    <h2>Cofind</h2>
                </div>
                <div className="footer-links">
                    <a href="#about">About Us</a>
                    <a href="#contact">Contact</a>
                    <a href="#privacy">Privacy Policy</a>
                    <a href="#terms">Terms of Service</a>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2024 Cofind. All rights reserved.</p>
            </div>
        </footer>
    );
}   