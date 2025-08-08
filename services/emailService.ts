import { ContactMessage } from '@/types/auth';

// Simulation d'un service d'envoi d'email
// En production, vous utiliseriez un service comme EmailJS, SendGrid, ou Nodemailer
export const sendContactEmail = async (message: ContactMessage): Promise<void> => {
  // Simulation d'une requête API
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Simulation d'une chance d'échec pour tester la gestion d'erreur
  if (Math.random() < 0.1) {
    throw new Error('Erreur lors de l\'envoi de l\'email. Veuillez réessayer.');
  }

  // En production, vous feriez quelque chose comme :
  /*
  const response = await fetch('/api/send-email', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(message),
  });

  if (!response.ok) {
    throw new Error('Erreur lors de l\'envoi de l\'email');
  }
  */

  console.log('Email envoyé:', message);
};

// Alternative avec EmailJS (service gratuit pour l'envoi d'emails)
export const sendEmailWithEmailJS = async (message: ContactMessage): Promise<void> => {
  // Vous devrez installer emailjs-com: npm install emailjs-com
  // Et configurer votre compte EmailJS
  
  /*
  import emailjs from 'emailjs-com';

  const templateParams = {
    from_name: message.name,
    from_email: message.email,
    subject: message.subject,
    message: message.message,
    to_email: 'contact@simpleblog.com'
  };

  await emailjs.send(
    'YOUR_SERVICE_ID',
    'YOUR_TEMPLATE_ID',
    templateParams,
    'YOUR_PUBLIC_KEY'
  );
  */
};
