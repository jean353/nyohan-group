import { FaPaintBrush, FaPrint, FaPalette, FaFileAlt, FaBox, FaLaptop, FaCheckCircle } from 'react-icons/fa';
import ScrollReveal from '../components/ui/ScrollReveal';
import Button from '../components/ui/Button';
import './Services.css';

const Services = () => {
    const designServices = [
        {
            icon: <FaPalette />,
            title: 'Identité Visuelle',
            description: 'Création de logos, chartes graphiques et branding complet pour une image de marque cohérente et impactante.',
            features: ['Logo professionnel', 'Charte graphique', 'Guide de style', 'Déclinaisons']
        },
        {
            icon: <FaFileAlt />,
            title: 'Supports Marketing',
            description: 'Conception de tous vos supports de communication print et digital pour promouvoir votre entreprise.',
            features: ['Flyers & Brochures', 'Affiches publicitaires', 'Catalogues', 'Présentations']
        },
        {
            icon: <FaBox />,
            title: 'Design Packaging',
            description: 'Conception d\'emballages créatifs et fonctionnels qui mettent en valeur vos produits.',
            features: ['Packaging produits', 'Étiquettes', 'Boîtes personnalisées', 'Design 3D']
        },
        {
            icon: <FaLaptop />,
            title: 'Design Web & Digital',
            description: 'Création de visuels pour le web, réseaux sociaux et supports digitaux.',
            features: ['Bannières web', 'Posts réseaux sociaux', 'Infographies', 'Newsletters']
        },
    ];

    const printServices = [
        {
            title: 'Cartes de Visite',
            description: 'Impression de cartes de visite professionnelles sur différents supports avec finitions premium.',
            types: ['Standard', 'Pelliculage brillant/mat', 'Vernis sélectif', 'Dorure']
        },
        {
            title: 'Flyers & Dépliants',
            description: 'Impression de flyers, brochures et dépliants en différents formats et grammages.',
            types: ['A6, A5, A4', 'Papier couché', 'Pliage multiple', 'Quantités variables']
        },
        {
            title: 'Affiches & Posters',
            description: 'Grand format pour vos communications visuelles avec qualité d\'impression optimale.',
            types: ['A3, A2, A1, A0', 'Papier photo', 'Blueback', 'Montage possible']
        },
        {
            title: 'Supports Publicitaires',
            description: 'Banderoles, bâches, roll-ups et kakémonos pour vos événements et points de vente.',
            types: ['Banderoles PVC', 'Roll-up', 'Kakémono', 'Enseigne lumineuse']
        },
        {
            title: 'Impression de Documents',
            description: 'Documents professionnels, rapports, catalogues et brochures de qualité.',
            types: ['Reliure', 'Dos carré collé', 'Spirale', 'Agrafage']
        },
        {
            title: 'Packaging & Étiquettes',
            description: 'Impression d\'emballages personnalisés et étiquettes pour tous types de produits.',
            types: ['Boîtes pliantes', 'Sachets', 'Étiquettes adhésives', 'Papier kraft']
        },
    ];

    const whyChooseUs = [
        'Équipements de pointe',
        'Qualité premium garantie',
        'Délais respectés',
        'Tarifs compétitifs',
        'Conseil personnalisé',
        'Service client réactif',
    ];

    return (
        <div className="services-page">
            {/* Header Section */}
            <section className="services-header">
                <div className="container">
                    <ScrollReveal animation="slide-up">
                        <h1 className="page-title">Nos Services</h1>
                        <p className="page-subtitle">
                            Solutions complètes en design graphique et imprimerie pour tous vos besoins professionnels
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Design Services */}
            <section className="section">
                <div className="container">
                    <ScrollReveal animation="fade-in">
                        <div className="services-intro">
                            <FaPaintBrush className="services-intro-icon" />
                            <h2 className="section-title">Design Graphique</h2>
                            <p className="section-subtitle">
                                Des créations visuelles uniques et impactantes pour donner vie à votre marque
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="services-grid">
                        {designServices.map((service, index) => (
                            <ScrollReveal key={index} animation="scale-in" delay={index % 2 === 0 ? 1 : 2}>
                                <div className="service-card">
                                    <div className="service-icon">{service.icon}</div>
                                    <h3 className="service-title">{service.title}</h3>
                                    <p className="service-description">{service.description}</p>
                                    <ul className="service-features">
                                        {service.features.map((feature, idx) => (
                                            <li key={idx}>
                                                <FaCheckCircle /> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Print Services */}
            <section className="section section-alt">
                <div className="container">
                    <ScrollReveal animation="fade-in">
                        <div className="services-intro">
                            <FaPrint className="services-intro-icon" />
                            <h2 className="section-title">Imprimerie Professionnelle</h2>
                            <p className="section-subtitle">
                                Services d'impression de haute qualité avec finitions professionnelles
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="print-services-grid">
                        {printServices.map((service, index) => (
                            <ScrollReveal key={index} animation="slide-up" delay={(index % 3) + 1}>
                                <div className="print-service-card">
                                    <h3 className="print-service-title">{service.title}</h3>
                                    <p className="print-service-description">{service.description}</p>
                                    <div className="print-service-types">
                                        {service.types.map((type, idx) => (
                                            <span key={idx} className="print-type-badge">{type}</span>
                                        ))}
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section">
                <div className="container">
                    <ScrollReveal animation="fade-in">
                        <h2 className="section-title text-center">Pourquoi Nous Choisir ?</h2>
                        <p className="section-subtitle text-center">
                            Des avantages qui font la différence
                        </p>
                    </ScrollReveal>

                    <div className="why-choose-grid">
                        {whyChooseUs.map((item, index) => (
                            <ScrollReveal key={index} animation="scale-in" delay={(index % 3) + 1}>
                                <div className="why-choose-item">
                                    <FaCheckCircle className="why-choose-icon" />
                                    <span>{item}</span>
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
                            <h2 className="cta-title">Besoin d'un Devis ?</h2>
                            <p className="cta-text">
                                Contactez-nous pour discuter de votre projet et recevoir une estimation gratuite.
                            </p>
                            <Button variant="primary" href="/contact">
                                Demander un Devis Gratuit
                            </Button>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
};

export default Services;
