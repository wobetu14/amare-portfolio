import { whatsappHref } from '../utils/links'
import './FloatingCTA.css'

export default function FloatingCTA() {
  return (
    <a
      className="fab"
      href={whatsappHref()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <span className="fab__icon">💬</span>
      <span className="fab__label">Chat with me</span>
    </a>
  )
}
