import { FaCheck, FaUsers, FaLightbulb, FaHeart } from 'react-icons/fa';
import ScrollReveal from '../components/ui/ScrollReveal';
import Button from '../components/ui/Button';
import './About.css';

const About = () => {
    const values = [
        {
            icon: <FaLightbulb />,
            title: 'Créativité',
            description: 'Des idées innovantes et uniques pour chaque projet.',
        },
        {
            icon: <FaCheck />,
            title: 'Excellence',
            description: 'Qualité supérieure dans tout ce que nous créons.',
        },
        {
            icon: <FaUsers />,
            title: 'Collaboration',
            description: 'Un partenariat étroit avec nos clients.',
        },
        {
            icon: <FaHeart />,
            title: 'Passion',
            description: 'L\'amour du design et de l\'impression.',
        },
    ];

    const team = [
        {
            name: 'N. Yohane',
            role: 'Fondateur & Directeur Créatif',
            image: 'https://via.placeholder.com/300x300/E93C6C/FFFFFF?text=N.Y',
        },
        {
            name: 'Directeur Design',
            role: 'Lead Designer',
            image: 'https://via.placeholder.com/300x300/1D79E4/FFFFFF?text=Design',
        },
        {
            name: 'Responsable Production',
            role: 'Chef de Production',
            image: 'https://via.placeholder.com/300x300/E93C6C/FFFFFF?text=Print',
        },
    ];

    return (
        <div className="about-page">
            {/* Header Section */}
            <section className="about-header">
                <div className="container">
                    <ScrollReveal animation="slide-up">
                        <h1 className="page-title">À Propos de Nous</h1>
                        <p className="page-subtitle">
                            Votre partenaire créatif pour tous vos besoins en design et imprimerie
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Mission Section */}
            <section className="section">
                <div className="container">
                    <div className="mission-content">
                        <ScrollReveal animation="slide-right">
                            <div className="mission-text">
                                <h2 className="section-title">Notre Mission</h2>
                                <p>
                                    Chez <strong>N. YOHANE GROUPS</strong>, nous croyons que chaque marque mérite une identité visuelle
                                    exceptionnelle. Depuis plus de 10 ans, nous accompagnons les entreprises et les particuliers
                                    dans la création de designs impactants et l'impression de supports de qualité professionnelle.
                                </p>
                                <p>
                                    Notre engagement est simple : transformer vos idées en réalisations concrètes qui dépassent
                                    vos attentes. Nous combinons créativité, expertise technique et service client irréprochable
                                    pour garantir votre satisfaction à chaque projet.
                                </p>
                                <p>
                                    Que ce soit pour créer votre identité visuelle, concevoir vos supports de communication ou
                                    imprimer vos documents, nous mettons notre passion et notre savoir-faire à votre service.
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="slide-left" delay={1}>
                            <div className="mission-image">
                                <img
                                    src="https://via.placeholder.com/600x400/E93C6C/FFFFFF?text=N.+Yohane+Groups"
                                    alt="N. YOHANE GROUPS"
                                />
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="section section-alt">
                <div className="container">
                    <ScrollReveal animation="fade-in">
                        <h2 className="section-title text-center">Nos Valeurs</h2>
                        <p className="section-subtitle text-center">
                            Les principes qui guident notre travail au quotidien
                        </p>
                    </ScrollReveal>

                    <div className="values-grid">
                        {values.map((value, index) => (
                            <ScrollReveal key={index} animation="scale-in" delay={index + 1}>
                                <div className="value-card">
                                    <div className="value-icon">{value.icon}</div>
                                    <h3 className="value-title">{value.title}</h3>
                                    <p className="value-description">{value.description}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="section">
                <div className="container">
                    <ScrollReveal animation="fade-in">
                        <h2 className="section-title text-center">Notre Équipe</h2>
                        <p className="section-subtitle text-center">
                            Des professionnels passionnés à votre service
                        </p>
                    </ScrollReveal>

                    <div className="team-grid">
                        {team.map((member, index) => (
                            <ScrollReveal key={index} animation="slide-up" delay={index + 1}>
                                <div className="team-member">
                                    <div className="team-member-image">
                                        <img src={member.image} alt={member.name} />
                                    </div>
                                    <h3 className="team-member-name">{member.name}</h3>
                                    <p className="team-member-role">{member.role}</p>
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
                        <ScrollReveal animation="scale-in">
                            <div className="stat-item">
                                <div className="stat-number">10+</div>
                                <div className="stat-label">Années d'Expérience</div>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal animation="scale-in" delay={1}>
                            <div className="stat-item">
                                <div className="stat-number">500+</div>
                                <div className="stat-label">Projets Réalisés</div>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal animation="scale-in" delay={2}>
                            <div className="stat-item">
                                <div className="stat-number">300+</div>
                                <div className="stat-label">Clients Satisfaits</div>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal animation="scale-in" delay={3}>
                            <div className="stat-item">
                                <div className="stat-number">99%</div>
                                <div className="stat-label">Taux de Satisfaction</div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <ScrollReveal animation="scale-in">
                        <div className="cta-content">
                            <h2 className="cta-title">Travaillons Ensemble</h2>
                            <p className="cta-text">
                                Découvrez comment nous pouvons vous aider à atteindre vos objectifs.
                            </p>
                            <Button variant="primary" href="/contact">
                                Contactez-Nous
                            </Button>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
};

export default About;
