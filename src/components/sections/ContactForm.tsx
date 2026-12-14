import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CheckCircle2, Mail, MessageCircle, Pencil } from 'lucide-react'
import { services } from '../../data/services'
import { useLanguage } from '../../i18n/useLanguage'
import { mailtoWithBody, whatsappHref } from '../../utils/links'
import { Button } from '../ui/Button'

interface FormValues {
  name: string
  company: string
  email: string
  phone: string
  service: string
  workers: string
  message: string
}
type Errors = Partial<Record<keyof FormValues, string>>

const empty: FormValues = { name: '', company: '', email: '', phone: '', service: '', workers: '', message: '' }
const OTHER = 'other'

export function ContactForm() {
  const { t } = useLanguage()
  const c = t.contact
  const [params] = useSearchParams()
  const preset = params.get('service')
  const [values, setValues] = useState<FormValues>(() => ({
    ...empty,
    service: services.some((s) => s.id === preset) ? (preset as string) : '',
  }))
  const [errors, setErrors] = useState<Errors>({})
  const [prepared, setPrepared] = useState(false)

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name as keyof FormValues]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const validate = (v: FormValues): Errors => {
    const er: Errors = {}
    if (!v.name.trim()) er.name = c.errors.required
    if (!v.email.trim()) er.email = c.errors.required
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) er.email = c.errors.email
    if (!v.phone.trim()) er.phone = c.errors.required
    else if (v.phone.replace(/\D/g, '').length < 7) er.phone = c.errors.phone
    if (!v.service) er.service = c.errors.required
    if (!v.workers.trim()) er.workers = c.errors.required
    else if (!(Number(v.workers) >= 1)) er.workers = c.errors.workers
    return er
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const er = validate(values)
    setErrors(er)
    if (Object.keys(er).length === 0) {
      setPrepared(true)
    } else {
      // Move focus to the first invalid field.
      const first = Object.keys(er)[0]
      document.getElementById(`field-${first}`)?.focus()
    }
  }

  const serviceLabel = (id: string) =>
    id === OTHER ? c.other : t.services.items[id as keyof typeof t.services.items]?.title ?? id

  const summary = [
    c.summaryHead,
    '',
    `${c.fields.name}: ${values.name}`,
    `${c.fields.company}: ${values.company || '-'}`,
    `${c.fields.email}: ${values.email}`,
    `${c.fields.phone}: ${values.phone}`,
    `${c.fields.service}: ${serviceLabel(values.service)}`,
    `${c.fields.workers}: ${values.workers}`,
    `${c.fields.message}: ${values.message || '-'}`,
  ].join('\n')

  if (prepared) {
    return (
      <div className="form-result" role="status">
        <CheckCircle2 size={34} aria-hidden="true" />
        <h3>{c.resultTitle}</h3>
        <p>{c.resultText}</p>
        <pre className="form-result__summary">{summary}</pre>
        <div className="form-result__actions">
          <Button href={whatsappHref(summary)} external>
            <MessageCircle size={18} aria-hidden="true" /> {c.sendWhatsapp}
          </Button>
          <Button href={mailtoWithBody(c.summaryHead, summary)} variant="ghost" arrow={false}>
            <Mail size={18} aria-hidden="true" /> {c.sendEmail}
          </Button>
          <button type="button" className="form-result__edit" onClick={() => setPrepared(false)}>
            <Pencil size={16} aria-hidden="true" /> {c.edit}
          </button>
        </div>
      </div>
    )
  }

  const field = (
    name: keyof FormValues,
    label: string,
    input: 'text' | 'email' | 'tel' | 'number' | 'select' | 'textarea',
    opts: { required?: boolean; autoComplete?: string; wide?: boolean } = {},
  ) => {
    const id = `field-${name}`
    const err = errors[name]
    const shared = {
      id,
      name,
      value: values[name],
      onChange,
      'aria-invalid': err ? true : undefined,
      'aria-describedby': err ? `${id}-err` : undefined,
      required: opts.required,
      autoComplete: opts.autoComplete,
    }
    return (
      <div className={`field ${opts.wide ? 'field--wide' : ''} ${err ? 'has-error' : ''}`}>
        <label htmlFor={id}>
          {label}
          {opts.required ? null : <span className="field__opt"> ({c.optional})</span>}
        </label>
        {input === 'select' ? (
          <select {...shared}>
            <option value="">{c.placeholders.service}</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {t.services.items[s.id].title}
              </option>
            ))}
            <option value={OTHER}>{c.other}</option>
          </select>
        ) : input === 'textarea' ? (
          <textarea {...shared} rows={4} placeholder={c.placeholders.message} />
        ) : (
          <input
            {...shared}
            type={input}
            {...(input === 'number' ? { min: 1, inputMode: 'numeric' as const } : {})}
            {...(input === 'tel' || input === 'email' ? { dir: 'ltr' as const } : {})}
          />
        )}
        {err ? (
          <p className="field__err" id={`${id}-err`}>
            {err}
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <h3 className="form__title">{c.formTitle}</h3>
      <div className="form__grid">
        {field('name', c.fields.name, 'text', { required: true, autoComplete: 'name' })}
        {field('company', c.fields.company, 'text', { autoComplete: 'organization' })}
        {field('email', c.fields.email, 'email', { required: true, autoComplete: 'email' })}
        {field('phone', c.fields.phone, 'tel', { required: true, autoComplete: 'tel' })}
        {field('service', c.fields.service, 'select', { required: true })}
        {field('workers', c.fields.workers, 'number', { required: true })}
        {field('message', c.fields.message, 'textarea', { wide: true })}
      </div>
      <p className="form__notice">{c.notice}</p>
      <Button type="submit">{c.submit}</Button>
    </form>
  )
}
