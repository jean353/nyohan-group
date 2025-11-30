import { Link } from 'react-router-dom';
import { FaPaintBrush, FaPrint, FaRocket, FaCheckCircle, FaQuoteLeft } from 'react-icons/fa';
import ScrollReveal from '../components/ui/ScrollReveal';
import Button from '../components/ui/Button';
import './Home.css';

const Home = () => {
    const features = [
        {
            icon: <FaPaintBrush />,
            title: 'Design Créatif',
            description: 'Des créations uniques et impactantes qui reflètent votre identité de marque.',
        },
        {
            icon: <FaPrint />,
            title: 'Impression Professionnelle',
            description: 'Qualité supérieure avec des équipements de pointe et une finition impeccable.',
        },
        {
            icon: <FaRocket />,
            title: 'Livraison Rapide',
            description: 'Respect des délais garantis sans compromis sur la qualité de nos services.',
        },
    ];

    const stats = [
        { number: '500+', label: 'Projets Réalisés' },
        { number: '300+', label: 'Clients Satisfaits' },
        { number: '10+', label: "Années d'Expérience" },
        { number: '99%', label: 'Satisfaction' },
    ];

    const portfolioPreview = [
        {
            id: 1,
            title: 'Identité Visuelle Entreprise',
            category: 'Design',
            image: 'https://via.placeholder.com/400x300/E93C6C/FFFFFF?text=Design+1',
        },
        {
            id: 2,
            title: 'Impression Cartes de Visite',
            category: 'Imprimerie',
            image: 'https://via.placeholder.com/400x300/1D79E4/FFFFFF?text=Print+1',
        },
        {
            id: 3,
            title: 'Logo & Branding',
            category: 'Design',
            image: 'https://via.placeholder.com/400x300/E93C6C/FFFFFF?text=Design+2',
        },
    ];

    const testimonials = [
        {
            id: 1,
            name: 'Aminata Diallo',
            position: 'Directrice Marketing',
            text: 'Service exceptionnel ! N. YOHANE GROUPS a transformé notre image de marque avec créativité et professionnalisme.',
        },
        {
            id: 2,
            name: 'Moussa Ndiaye',
            position: 'Entrepreneur',
            text: 'Qualité d\'impression remarquable et respect des délais. Je recommande vivement !',
        },
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <ScrollReveal animation="slide-up">
                        <div className="hero-content">
                            <h1 className="hero-title">
                                Design & Imprimerie
                                <span className="hero-highlight"> d'Excellence</span>
                            </h1>
                            <p className="hero-subtitle">
                                Transformez vos idées en réalité avec N. YOHANE GROUPS.
                                Nous créons des designs impactants et offrons des services d'imprimerie de qualité professionnelle.
                            </p>
                            <div className="hero-buttons">
                                <Button variant="primary" href="/contact">
                                    Demander un Devis
                                </Button>
                                <Button variant="outline" href="/portfolio">
                                    Voir nos Réalisations
                                </Button>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Features Section */}
            <section className="section">
                <div className="container">
                    <ScrollReveal animation="fade-in">
                        <h2 className="section-title text-center">Pourquoi Nous Choisir ?</h2>
                        <p className="section-subtitle text-center">
                            Des solutions complètes pour tous vos besoins en design et impression
                        </p>
                    </ScrollReveal>

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <ScrollReveal key={index} animation="slide-up" delay={index + 1}>
                                <div className="feature-card">
                                    <div className="feature-icon">{feature.icon}</div>
                                    <h3 className="feature-title">{feature.title}</h3>
                                    <p className="feature-description">{feature.description}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="section section-alt">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <ScrollReveal key={index} animation="scale-in" delay={index + 1}>
                                <div className="stat-item">
                                    <div className="stat-number">{stat.number}</div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Preview */}
            <section className="section">
                <div className="container">
                    <ScrollReveal animation="fade-in">
                        <h2 className="section-title text-center">Nos Services</h2>
                        <p className="section-subtitle text-center">
                            Une gamme complète de services pour répondre à vos besoins
                        </p>
                    </ScrollReveal>

                    <div className="services-preview">
                        <ScrollReveal animation="slide-right">
                            <div className="service-preview-card service-design">
                                <div className="service-preview-content">
                                    <h3>Design Graphique</h3>
                                    <ul className="service-list">
                                        <li><FaCheckCircle /> Logo & Identité Visuelle</li>
                                        <li><FaCheckCircle /> Supports Marketing</li>
                                        <li><FaCheckCircle /> Design Packaging</li>
                                        <li><FaCheckCircle /> Design Web & Digital</li>
                                    </ul>
                                    <Link to="/services" className="service-link">
                                        En savoir plus →
                                    </Link>
                                </div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="slide-left" delay={1}>
                            <div className="service-preview-card service-print">
                                <div className="service-preview-content">
                                    <h3>Imprimerie</h3>
                                    <ul className="service-list">
                                        <li><FaCheckCircle /> Cartes de Visite</li>
                                        <li><FaCheckCircle /> Flyers & Brochures</li>
                                        <li><FaCheckCircle /> Affiches & Banderoles</li>
                                        <li><FaCheckCircle /> Packaging Personnalisé</li>
                                    </ul>
                                    <Link to="/services" className="service-link">
                                        En savoir plus →
                                    </Link>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Portfolio Preview */}
            <section className="section section-alt">
                <div className="container">
                    <ScrollReveal animation="fade-in">
                        <h2 className="section-title text-center">Nos Réalisations</h2>
                        <p className="section-subtitle text-center">
                            Découvrez quelques-uns de nos projets récents
                        </p>
                    </ScrollReveal>

                    <div className="portfolio-preview-grid">
                        {portfolioPreview.map((item, index) => (
                            <ScrollReveal key={item.id} animation="scale-in" delay={index + 1}>
                                <div className="portfolio-preview-item">
                                    <img src={item.image} alt={item.title} />
                                    <div className="portfolio-preview-overlay">
                                        <span className="portfolio-category">{item.category}</span>
                                        <h4 className="portfolio-title">{item.title}</h4>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                    <div className="text-center mt-xl">
                        <Button variant="primary" href="/portfolio">
                            Voir Tous les Projets
                        </Button>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section">
                <div className="container">
                    <ScrollReveal animation="fade-in">
                        <h2 className="section-title text-center">Ce Que Disent Nos Clients</h2>
                        <p className="section-subtitle text-center">
                            Leur satisfaction est notre plus belle récompense
                        </p>
                    </ScrollReveal>

                    <div className="testimonials-grid">
                        {testimonials.map((testimonial, index) => (
                            <ScrollReveal key={testimonial.id} animation="slide-up" delay={index + 1}>
                                <div className="testimonial-card">
                                    <FaQuoteLeft className="quote-icon" />
                                    <p className="testimonial-text">{testimonial.text}</p>
                                    <div className="testimonial-author">
                                        <strong>{testimonial.name}</strong>
                                        <span>{testimonial.position}</span>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <ScrollReveal animation="scale-in">
                        <div className="cta-content">
                            <h2 className="cta-title">Prêt à Démarrer Votre Projet ?</h2>
                            <p className="cta-text">
                                Contactez-nous dès aujourd'hui pour discuter de vos besoins et obtenir un devis gratuit.
                            </p>
                            <Button variant="secondary" href="/contact">
                                Demander un Devis Gratuit
                            </Button>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
};

export default Home;
