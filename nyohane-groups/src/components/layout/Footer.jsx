import { Link } from 'react-router-dom';
import SocialLinks from '../ui/SocialLinks';
import NewsletterForm from '../forms/NewsletterForm';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { path: '/', label: 'Accueil' },
        { path: '/services', label: 'Services' },
        { path: '/portfolio', label: 'Portfolio' },
        { path: '/a-propos', label: 'À Propos' },
    ];

    const services = [
        'Design Graphique',
        'Identité Visuelle',
        'Impression Numérique',
        'Impression Offset',
    ];

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    {/* Company Info */}
                    <div className="footer-column">
                        <div className="footer-logo">
                            <span className="logo-text">N. YOHANE</span>
                            <span className="logo-subtext">GROUPS</span>
                        </div>
                        <p className="footer-description">
                            Votre partenaire créatif pour tous vos besoins en design graphique et imprimerie.
                            Excellence, qualité et satisfaction garanties.
                        </p>
                        <SocialLinks variant="inline" className="footer-social" />
                    </div>

                    {/* Quick Links */}
                    <div className="footer-column">
                        <h4 className="footer-title">Liens Rapides</h4>
                        <ul className="footer-links">
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="footer-link">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link to="/mentions-legales" className="footer-link">
                                    Mentions Légales
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="footer-column">
                        <h4 className="footer-title">Nos Services</h4>
                        <ul className="footer-links">
                            {services.map((service) => (
                                <li key={service}>
                                    <span className="footer-link">{service}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="footer-column">
                        <h4 className="footer-title">Newsletter</h4>
                        <p className="footer-newsletter-text">
                            Restez informé de nos dernières créations et offres spéciales.
                        </p>
                        <NewsletterForm />
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {currentYear} N. YOHANE GROUPS. Tous droits réservés.
                    </p>
                    <p className="footer-credits">
                        Design & Imprimerie de qualité professionnelle
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
