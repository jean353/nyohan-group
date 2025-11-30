import { useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import Button from '../ui/Button';
import { generateWhatsAppLink, createContactMessage, WHATSAPP_NUMBER } from '../../utils/whatsapp';
import './ContactForm.css';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: 'Design',
        message: '',
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Le nom est requis';
        }

        if (!formData.email.trim()) {
            newErrors.email = "L'email est requis";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Email invalide';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Le téléphone est requis';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Le message est requis';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            // Create WhatsApp message
            const message = createContactMessage({
                name: formData.name,
                subject: formData.subject,
                message: formData.message,
            });

            // Generate WhatsApp link
            const whatsappUrl = generateWhatsAppLink(WHATSAPP_NUMBER, message);

            // Open WhatsApp
            window.open(whatsappUrl, '_blank');

            // Optionally reset form
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: 'Design',
                message: '',
            });
        }
    };

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="name">Nom Complet *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Votre nom"
                    />
                    {errors.name && <p className="error-message">{errors.name}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="votre@email.com"
                    />
                    {errors.email && <p className="error-message">{errors.email}</p>}
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="phone">Téléphone *</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+221 XX XXX XX XX"
                    />
                    {errors.phone && <p className="error-message">{errors.phone}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="subject">Sujet *</label>
                    <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                    >
                        <option value="Design">Design Graphique</option>
                        <option value="Imprimerie">Imprimerie</option>
                        <option value="Autre">Autre</option>
                    </select>
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Décrivez votre projet..."
                ></textarea>
                {errors.message && <p className="error-message">{errors.message}</p>}
            </div>

            <Button type="submit" variant="primary" icon={<FaPaperPlane />}>
                Envoyer via WhatsApp
            </Button>
        </form>
    );
};

export default ContactForm;
