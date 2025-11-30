import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import './SocialLinks.css';

const SocialLinks = ({ variant = 'inline', className = '' }) => {
    const socialMedia = [
        {
            name: 'Facebook',
            icon: <FaFacebook />,
            url: 'https://facebook.com', // TODO: Replace with actual Facebook page
            color: '#1877F2'
        },
        {
            name: 'Instagram',
            icon: <FaInstagram />,
            url: 'https://instagram.com', // TODO: Replace with actual Instagram profile
            color: '#E4405F'
        },
        {
            name: 'LinkedIn',
            icon: <FaLinkedin />,
            url: 'https://linkedin.com', // TODO: Replace with actual LinkedIn page
            color: '#0A66C2'
        },
        {
            name: 'WhatsApp',
            icon: <FaWhatsapp />,
            url: 'https://wa.me/221000000000', // TODO: Replace with actual WhatsApp number
            color: '#25D366'
        }
    ];

    return (
        <div className={`social-links social-links-${variant} ${className}`}>
            {socialMedia.map((social) => (
                <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={social.name}
                    style={{ '--social-color': social.color }}
                >
                    {social.icon}
                </a>
            ))}
        </div>
    );
};

export default SocialLinks;
