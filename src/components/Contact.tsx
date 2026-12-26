import type { ReactNode } from 'react'
import { contact } from '../content.ts'
import { CodeIcon, LinkedinIcon, MailIcon, PhoneIcon } from './icons.tsx'

export function Contact() {
  const { email, phone, linkedin, github } = contact
  return (
    <footer id="contacto" className="contact">
      <div className="container contact-layout">
        <div className="contact-intro">
          <h2>{contact.title}</h2>
          <p>{contact.text}</p>
        </div>
        <dl className="contact-list">
          <ContactRow icon={<MailIcon />} label="Correo">
            <a href={`mailto:${email}`}>{email}</a>
          </ContactRow>
          <ContactRow icon={<PhoneIcon />} label="WhatsApp y llamadas">
            <a href={`https://wa.me/${phone.international}`} aria-label={`Escribir por WhatsApp al ${phone.label}`}>
              {phone.label}
            </a>
            <a className="contact-call" href={`tel:+${phone.international}`}>
              Llamar
            </a>
          </ContactRow>
          <ContactRow icon={<LinkedinIcon />} label="LinkedIn">
            <a href={linkedin.url}>{linkedin.label}</a>
          </ContactRow>
          <ContactRow icon={<CodeIcon />} label="GitHub">
            <a href={github.url}>{github.label}</a>
          </ContactRow>
        </dl>
      </div>
    </footer>
  )
}

function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="contact-row">
      <dt>
        {icon}
        {label}
      </dt>
      <dd>{children}</dd>
    </div>
  )
}
