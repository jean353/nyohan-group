/**
 * WhatsApp Utility Functions
 * Generates WhatsApp links with pre-filled messages
 */

/**
 * Format a WhatsApp link with pre-filled message
 * @param {string} phoneNumber - WhatsApp phone number (with country code, no + or spaces)
 * @param {string} message - Message to pre-fill
 * @returns {string} - Complete WhatsApp URL
 */
export const generateWhatsAppLink = (phoneNumber, message) => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};

/**
 * Create contact form message for WhatsApp
 * @param {Object} formData - Form data object
 * @param {string} formData.name - Customer name
 * @param {string} formData.subject - Subject of inquiry
 * @param {string} formData.message - Customer message
 * @returns {string} - Formatted message
 */
export const createContactMessage = ({ name, subject, message }) => {
  return `Bonjour N. YOHANE GROUPS. Je suis ${name} et je souhaite un devis concernant : ${subject}. Mon message est : ${message}`;
};

/**
 * Default WhatsApp number for N. YOHANE GROUPS
 * TODO: Replace with actual WhatsApp number (format: country code + number, e.g., 221123456789)
 */
export const WHATSAPP_NUMBER = '221000000000'; // Replace with actual number
