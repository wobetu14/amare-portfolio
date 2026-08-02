import { contact } from '../data/portfolio'

// Builds the href strings used by every call-to-action in the site.
export const telHref = `tel:${contact.phone}`

export const mailHref = (subject = 'Consultancy Inquiry') =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`

export const whatsappHref = (
  text = `Hello ${contact.name}, I'd like to discuss a consultancy engagement.`
) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`
