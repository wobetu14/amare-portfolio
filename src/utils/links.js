import { contact } from '../data/portfolio'

// Builds the href strings used by every call-to-action in the site.

// Gmail compose URL — opens Gmail's compose window with the recipient and
// subject prefilled (instead of the OS default mail client via mailto:).
export const gmailHref = (subject = 'Consultancy Inquiry') =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    contact.email
  )}&su=${encodeURIComponent(subject)}`

export const mailHref = (subject = 'Consultancy Inquiry') =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`

export const whatsappHref = (
  text = `Hello ${contact.name}, I'd like to discuss a consultancy engagement.`
) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`

// "Call" CTAs route to WhatsApp — opens the chat where users can place a
// WhatsApp voice call. Uses the plain wa.me link (no prefilled message).
export const whatsappCallHref = `https://wa.me/${contact.whatsapp}`
