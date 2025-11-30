import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import ScrollReveal from '../components/ui/ScrollReveal';
import ContactForm from '../components/forms/ContactForm';
import SocialLinks from '../components/ui/SocialLinks';
import './Contact.css';

const Contact = () => {
    const contactInfo = [
        {
            icon: <FaPhone />,
            title: 'Téléphone',
            details: ['+221 XX XXX XX XX'], // TODO: Replace with actual phone
        },
        {
            icon: <FaEnvelope />,
            title: 'Email',
            details: ['contact@nyohanegroups.com'], // TODO: Replace with actual email
        },
        {
            icon: <FaMapMarkerAlt />,
            title: 'Adresse',
            details: ['Dakar, Sénégal'], // TODO: Replace with actual address
        },
        {
            icon: <FaClock />,
            title: 'Horaires',
            details: ['Lun - Ven: 8h - 18h', 'Sam: 9h - 13h'],
        },
    ];

    return (
        <div className="contact-page">
            {/* Header Section */}
            <section className="contact-header">
                <div className="container">
                    <ScrollReveal animation="slide-up">
                        <h1 className="page-title">Contactez-Nous</h1>
                        <p className="page-subtitle">
                            Nous sommes là pour répondre à toutes vos questions et discuter de vos projets
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Contact Content */}
            <section className="section">
                <div className="container">
                    <div className="contact-content">
                        {/* Contact Form */}
                        <ScrollReveal animation="slide-right">
                            <div className="contact-form-section">
                                <h2 className="section-title">Demander un Devis</h2>
                                <p className="section-description">
                                    Remplissez le formulaire ci-dessous et nous vous contacterons rapidement via WhatsApp.
                                </p>
                                <ContactForm />
                            </div>
                        </ScrollReveal>

                        {/* Contact Info */}
                        <ScrollReveal animation="slide-left" delay={1}>
                            <div className="contact-info-section">
                                <h2 className="section-title">Informations de Contact</h2>
                                <p className="section-description">
                                    N'hésitez pas à nous contacter par téléphone, email ou à nous rendre visite.
                                </p>

                                <div className="contact-info-list">
                                    {contactInfo.map((info, index) => (
                                        <div key={index} className="contact-info-item">
                                            <div className="contact-info-icon">{info.icon}</div>
                                            <div className="contact-info-content">
                                                <h3 className="contact-info-title">{info.title}</h3>
                                                {info.details.map((detail, idx) => (
                                                    <p key={idx} className="contact-info-detail">{detail}</p>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="contact-social">
                                    <h3 className="contact-social-title">Suivez-nous</h3>
                                    <SocialLinks variant="inline" />
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Map Section (Optional) */}
            <section className="section section-alt">
                <div className="container">
                    <ScrollReveal animation="fade-in">
                        <div className="map-container">
                            <h2 className="section-title text-center">Notre Localisation</h2>
                            <div className="map-placeholder">
                                <FaMapMarkerAlt />
                                <p>Carte de localisation</p>
                                <small>Dakar, Sénégal</small>
                            </div>
                            {/* TODO: Add actual Google Maps embed */}
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
};

export default Contact;
