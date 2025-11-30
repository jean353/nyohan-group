import { useState } from 'react';
import { FaFilter, FaTimes } from 'react-icons/fa';
import ScrollReveal from '../components/ui/ScrollReveal';
import Button from '../components/ui/Button';
import './Portfolio.css';

const Portfolio = () => {
    const [activeFilter, setActiveFilter] = useState('tous');
    const [selectedProject, setSelectedProject] = useState(null);

    const filters = [
        { id: 'tous', label: 'Tous' },
        { id: 'design', label: 'Design' },
        { id: 'imprimerie', label: 'Imprimerie' },
        { id: 'branding', label: 'Branding' },
    ];

    const projects = [
        {
            id: 1,
            title: 'Identité Visuelle Restaurant',
            category: 'branding',
            tags: ['Logo', 'Charte graphique', 'Menu'],
            image: 'https://via.placeholder.com/600x450/E93C6C/FFFFFF?text=Restaurant+Branding',
            description: 'Création complète de l\'identité visuelle pour un restaurant gastronomique incluant logo, charte graphique et supports marketing.'
        },
        {
            id: 2,
            title: 'Campagne Publicitaire',
            category: 'design',
            tags: ['Affiche', 'Flyer', 'Réseaux sociaux'],
            image: 'https://via.placeholder.com/600x450/1D79E4/FFFFFF?text=Campaign+Design',
            description: 'Design d\'une campagne publicitaire complète avec déclinaisons sur différents supports print et digital.'
        },
        {
            id: 3,
            title: 'Impression Packaging Produit',
            category: 'imprimerie',
            tags: ['Boîte', 'Étiquette', 'Packaging'],
            image: 'https://via.placeholder.com/600x450/E93C6C/FFFFFF?text=Product+Packaging',
            description: 'Impression de packaging personnalisé avec finitions premium pour une gamme de produits cosmétiques.'
        },
        {
            id: 4,
            title: 'Logo & Branding Startup Tech',
            category: 'branding',
            tags: ['Logo', 'Business cards', 'Guide de style'],
            image: 'https://via.placeholder.com/600x450/1D79E4/FFFFFF?text=Tech+Branding',
            description: 'Développement de l\'identité visuelle complète pour une startup technologique.'
        },
        {
            id: 5,
            title: 'Supports Marketing Événement',
            category: 'design',
            tags: ['Roll-up', 'Bannière', 'Programme'],
            image: 'https://via.placeholder.com/600x450/E93C6C/FFFFFF?text=Event+Materials',
            description: 'Conception et design de tous les supports de communication pour un événement corporate.'
        },
        {
            id: 6,
            title: 'Catalogue Produits',
            category: 'imprimerie',
            tags: ['Catalogue', 'Impression', 'Reliure'],
            image: 'https://via.placeholder.com/600x450/1D79E4/FFFFFF?text=Product+Catalog',
            description: 'Impression d\'un catalogue produits de 48 pages avec reliure dos carré collé.'
        },
        {
            id: 7,
            title: 'Branding Boutique Mode',
            category: 'branding',
            tags: ['Logo', 'Packaging', 'Étiquettes'],
            image: 'https://via.placeholder.com/600x450/E93C6C/FFFFFF?text=Fashion+Branding',
            description: 'Création d\'une identité visuelle complète pour une boutique de mode avec tous les supports.'
        },
        {
            id: 8,
            title: 'Flyers & Affiches Concert',
            category: 'imprimerie',
            tags: ['Affiche A2', 'Flyer A5', 'Ticket'],
            image: 'https://via.placeholder.com/600x450/1D79E4/FFFFFF?text=Concert+Prints',
            description: 'Impression de supports promotionnels pour un concert avec différents formats.'
        },
        {
            id: 9,
            title: 'Design Application Mobile',
            category: 'design',
            tags: ['UI/UX', 'Mockup', 'Icônes'],
            image: 'https://via.placeholder.com/600x450/E93C6C/FFFFFF?text=Mobile+App+Design',
            description: 'Design de l\'interface utilisateur et création d\'assets pour une application mobile.'
        },
    ];

    const filteredProjects = activeFilter === 'tous'
        ? projects
        : projects.filter(project => project.category === activeFilter);

    return (
        <div className="portfolio-page">
            {/* Header Section */}
            <section className="portfolio-header">
                <div className="container">
                    <ScrollReveal animation="slide-up">
                        <h1 className="page-title">Notre Portfolio</h1>
                        <p className="page-subtitle">
                            Découvrez nos réalisations et laissez-vous inspirer par notre créativité
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Filter Section */}
            <section className="section">
                <div className="container">
                    <ScrollReveal animation="fade-in">
                        <div className="portfolio-filters">
                            <FaFilter className="filter-icon" />
                            {filters.map((filter) => (
                                <button
                                    key={filter.id}
                                    className={`filter-btn ${activeFilter === filter.id ? 'filter-btn-active' : ''}`}
                                    onClick={() => setActiveFilter(filter.id)}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                    </ScrollReveal>

                    {/* Portfolio Grid */}
                    <div className="portfolio-grid">
                        {filteredProjects.map((project, index) => (
                            <ScrollReveal key={project.id} animation="scale-in" delay={(index % 3) + 1}>
                                <div
                                    className="portfolio-item"
                                    onClick={() => setSelectedProject(project)}
                                >
                                    <img src={project.image} alt={project.title} />
                                    <div className="portfolio-item-overlay">
                                        <h3 className="portfolio-item-title">{project.title}</h3>
                                        <div className="portfolio-item-tags">
                                            {project.tags.map((tag, idx) => (
                                                <span key={idx} className="portfolio-tag">{tag}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                    {filteredProjects.length === 0 && (
                        <div className="no-results">
                            <p>Aucun projet trouvé dans cette catégorie.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <ScrollReveal animation="scale-in">
                        <div className="cta-content">
                            <h2 className="cta-title">Prêt à Créer Ensemble ?</h2>
                            <p className="cta-text">
                                Transformons vos idées en réalisations exceptionnelles.
                            </p>
                            <Button variant="primary" href="/contact">
                                Démarrer Votre Projet
                            </Button>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Project Modal */}
            {selectedProject && (
                <div className="project-modal" onClick={() => setSelectedProject(null)}>
                    <div className="project-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button
                            className="project-modal-close"
                            onClick={() => setSelectedProject(null)}
                        >
                            <FaTimes />
                        </button>
                        <img src={selectedProject.image} alt={selectedProject.title} />
                        <div className="project-modal-info">
                            <h2>{selectedProject.title}</h2>
                            <div className="project-modal-tags">
                                {selectedProject.tags.map((tag, idx) => (
                                    <span key={idx} className="portfolio-tag">{tag}</span>
                                ))}
                            </div>
                            <p>{selectedProject.description}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Portfolio;
