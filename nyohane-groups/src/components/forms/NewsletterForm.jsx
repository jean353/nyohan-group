import { useState } from 'react';
import { FaEnvelope } from 'react-icons/fa';
import './NewsletterForm.css';

const NewsletterForm = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess(false);

        // Validate email
        if (!email.trim()) {
            setError("L'email est requis");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError('Email invalide');
            return;
        }

        setIsLoading(true);

        // TODO: Integrate with MailChimp or Sendinblue
        // For now, simulate an API call
        setTimeout(() => {
            console.log('Newsletter subscription:', email);
            setSuccess(true);
            setEmail('');
            setIsLoading(false);

            // Hide success message after 5 seconds
            setTimeout(() => {
                setSuccess(false);
            }, 5000);
        }, 1000);

        // Example MailChimp integration (uncomment and configure):
        /*
        try {
          const response = await fetch('YOUR_MAILCHIMP_API_ENDPOINT', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email }),
          });
    
          if (response.ok) {
            setSuccess(true);
            setEmail('');
          } else {
            setError('Une erreur est survenue');
          }
        } catch (err) {
          setError('Une erreur est survenue');
        } finally {
          setIsLoading(false);
        }
        */
    };

    return (
        <div className="newsletter-form-wrapper">
            <form className="newsletter-form" onSubmit={handleSubmit}>
                <div className="newsletter-input-group">
                    <FaEnvelope className="newsletter-icon" />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Votre email"
                        className="newsletter-input"
                        disabled={isLoading}
                    />
                </div>
                <button
                    type="submit"
                    className="newsletter-submit"
                    disabled={isLoading}
                >
                    {isLoading ? 'Envoi...' : "S'inscrire"}
                </button>
            </form>

            {error && <p className="newsletter-error">{error}</p>}
            {success && (
                <p className="newsletter-success">
                    Merci ! Vous êtes inscrit à notre newsletter.
                </p>
            )}
        </div>
    );
};

export default NewsletterForm;
