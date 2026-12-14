import { company } from '../data/company'

export const telHref = `tel:${company.phoneTel}`
export const mailHref = `mailto:${company.email}`

export function whatsappHref(message?: string) {
  const base = `https://wa.me/${company.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function mailtoWithBody(subject: string, body: string) {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
