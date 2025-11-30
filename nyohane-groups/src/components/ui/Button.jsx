import './Button.css';

const Button = ({
    children,
    variant = 'primary',
    onClick,
    type = 'button',
    href,
    disabled = false,
    icon,
    className = ''
}) => {
    const baseClass = 'btn';
    const variantClass = `btn-${variant}`;
    const combinedClass = `${baseClass} ${variantClass} ${className}`.trim();

    // If href is provided, render as anchor tag
    if (href) {
        return (
            <a
                href={href}
                className={combinedClass}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
                {icon && <span className="btn-icon">{icon}</span>}
                {children}
            </a>
        );
    }

    // Otherwise, render as button
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={combinedClass}
        >
            {icon && <span className="btn-icon">{icon}</span>}
            {children}
        </button>
    );
};

export default Button;
