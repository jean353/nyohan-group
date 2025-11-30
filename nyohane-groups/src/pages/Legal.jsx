import ScrollReveal from '../components/ui/ScrollReveal';
import './Legal.css';

const Legal = () => {
    return (
        <div className="legal-page">
            {/* Header Section */}
            <section className="legal-header">
                <div className="container">
                    <ScrollReveal animation="slide-up">
                        <h1 className="page-title">Mentions Légales</h1>
                    </ScrollReveal>
                </div>
            </section>

            {/* Legal Content */}
            <section className="section">
                <div className="container">
                    <div className="legal-content">
                        <ScrollReveal animation="fade-in">
                            <div className="legal-section">
                                <h2>Informations sur l'Entreprise</h2>
                                <p>
                                    <strong>Nom de l'entreprise :</strong> N. YOHANE GROUPS<br />
                                    <strong>Forme juridique :</strong> [À compléter]<br />
                                    <strong>Siège social :</strong> Dakar, Sénégal<br />
                                    <strong>Email :</strong> contact@nyohanegroups.com<br />
                                    <strong>Téléphone :</strong> +221 XX XXX XX XX
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-in" delay={1}>
                            <div className="legal-section">
                                <h2>Directeur de Publication</h2>
                                <p>
                                    <strong>Nom :</strong> N. Yohane<br />
                                    <strong>Qualité :</strong> Directeur Général
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-in" delay={2}>
                            <div className="legal-section">
                                <h2>Hébergement du Site</h2>
                                <p>
                                    Ce site est hébergé par :<br />
                                    <strong>[Nom de l'hébergeur]</strong><br />
                                    [Adresse de l'hébergeur]<br />
                                    Téléphone : [Numéro de téléphone]
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-in" delay={3}>
                            <div className="legal-section">
                                <h2>Propriété Intellectuelle</h2>
                                <p>
                                    L'ensemble du contenu de ce site (textes, images, vidéos, logos, graphismes, etc.)
                                    est la propriété exclusive de N. YOHANE GROUPS, sauf mention contraire.
                                    Toute reproduction, distribution, modification, adaptation, retransmission ou
                                    publication de ces différents éléments est strictement interdite sans l'accord
                                    écrit préalable de N. YOHANE GROUPS.
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-in" delay={4}>
                            <div className="legal-section">
                                <h2>Protection des Données Personnelles</h2>
                                <p>
                                    Conformément à la loi sur la protection des données personnelles, vous disposez
                                    d'un droit d'accès, de modification, de rectification et de suppression des données
                                    vous concernant. Pour exercer ce droit, veuillez nous contacter à l'adresse suivante :
                                    contact@nyohanegroups.com
                                </p>
                                <p>
                                    Les informations collectées via les formulaires de contact sont utilisées
                                    uniquement pour répondre à vos demandes et ne sont jamais transmises à des tiers.
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-in" delay={5}>
                            <div className="legal-section">
                                <h2>Cookies</h2>
                                <p>
                                    Ce site n'utilise pas de cookies de tracking. Seuls des cookies techniques
                                    nécessaires au bon fonctionnement du site peuvent être utilisés.
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-in" delay={6}>
                            <div className="legal-section">
                                <h2>Limitation de Responsabilité</h2>
                                <p>
                                    N. YOHANE GROUPS s'efforce d'assurer l'exactitude et la mise à jour des informations
                                    diffusées sur ce site. Toutefois, N. YOHANE GROUPS ne peut garantir l'exactitude,
                                    la précision ou l'exhaustivité des informations mises à disposition sur ce site.
                                </p>
                                <p>
                                    N. YOHANE GROUPS ne pourra être tenu responsable des dommages directs ou indirects
                                    qui pourraient résulter de l'accès au site ou de l'utilisation de celui-ci.
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-in" delay={7}>
                            <div className="legal-section">
                                <h2>Droit Applicable</h2>
                                <p>
                                    Les présentes mentions légales sont régies par le droit sénégalais.
                                    En cas de litige, les tribunaux sénégalais seront seuls compétents.
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-in" delay={8}>
                            <div className="legal-section">
                                <h2>Contact</h2>
                                <p>
                                    Pour toute question concernant ces mentions légales, veuillez nous contacter :
                                </p>
                                <p>
                                    <strong>Email :</strong> contact@nyohanegroups.com<br />
                                    <strong>Téléphone :</strong> +221 XX XXX XX XX
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-in" delay={9}>
                            <div className="legal-footer">
                                <p>
                                    <em>Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</em>
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Legal;
