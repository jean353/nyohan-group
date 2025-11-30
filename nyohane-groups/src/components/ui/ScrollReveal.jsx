import { useEffect, useRef, useState } from 'react';
import './ScrollReveal.css';

/**
 * ScrollReveal Component
 * Wrapper that animates children when they scroll into view
 */
const ScrollReveal = ({
    children,
    animation = 'slide-up',
    delay = 0,
    threshold = 0.1,
    className = ''
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    // Optionally unobserve after animation triggers
                    observer.unobserve(entry.target);
                }
            },
            {
                threshold,
                rootMargin: '0px'
            }
        );

        const currentElement = elementRef.current;
        if (currentElement) {
            observer.observe(currentElement);
        }

        return () => {
            if (currentElement) {
                observer.unobserve(currentElement);
            }
        };
    }, [threshold]);

    const animationClass = isVisible ? animation : '';
    const delayClass = delay > 0 ? `delay-${delay}` : '';

    return (
        <div
            ref={elementRef}
            className={`scroll-reveal ${animationClass} ${delayClass} ${className}`}
        >
            {children}
        </div>
    );
};

export default ScrollReveal;
