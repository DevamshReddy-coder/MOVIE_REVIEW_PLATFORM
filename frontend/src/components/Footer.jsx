import { Film, Github, Twitter, Instagram } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <div className="logo">
                        <Film className="logo-icon" size={28} />
                        <span>CINE<span className="accent">CRITIQ</span></span>
                    </div>
                    <p>Your ultimate destination for authentic movie reviews and cinematic discovery.</p>
                </div>

                <div className="footer-links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/movies">Explore Movies</a></li>
                        <li><a href="/profile">Watchlist</a></li>
                        <li><a href="/auth">Sign In</a></li>
                    </ul>
                </div>

                <div className="footer-social">
                    <h4>Connect With Us</h4>
                    <div className="social-icons">
                        <Github size={20} />
                        <Twitter size={20} />
                        <Instagram size={20} />
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2024 CineCritiq. All cinematic rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
