import { useState } from 'react'
import { CheckCircle2, Mail, Phone } from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import FormField from '../components/common/FormField.jsx'
import { validateEmail, validateIndianMobile, validateRequired } from '../utils/validators.js'
import brand from '../data/brands.js'

export default function Contact() {
  usePageTitle('Contact Us', `Contact the ${brand.name} demo — the form demonstrates validation and success states only.`)

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    const nameError = validateRequired(form.name, 'Name')
    if (nameError) nextErrors.name = nameError
    const emailError = validateEmail(form.email)
    if (emailError) nextErrors.email = emailError
    if (form.phone.trim()) {
      const phoneError = validateIndianMobile(form.phone)
      if (phoneError) nextErrors.phone = phoneError
    }
    const messageError = validateRequired(form.message, 'Message')
    if (messageError) nextErrors.message = messageError
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSent(true)
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <Container className="py-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold text-ink">Contact Us</h1>
          <p className="mt-3 leading-relaxed text-muted">
            Have feedback on the demo, or want to understand how something was built? Send a message
            through the form.{' '}
            <strong className="text-ink">
              This is a demo interface — no email is actually sent
            </strong>
            , and nothing you type leaves your browser.
          </p>

          <ul className="mt-8 space-y-4 text-sm text-muted">
            <li className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-aqua/20">
                <Mail className="h-5 w-5 text-teal" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-ink">Demo email</span>
                {brand.email}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-aqua/20">
                <Phone className="h-5 w-5 text-teal" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-ink">Demo phone</span>
                {brand.phone} <span className="text-xs">({brand.phoneNote})</span>
              </span>
            </li>
          </ul>
        </div>

        <form onSubmit={submit} noValidate className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          {sent ? (
            <div role="status" className="mb-6 flex items-start gap-3 rounded-xl border border-teal/40 bg-teal/10 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
              <p className="text-sm text-ink">
                Your message was <strong>submitted in this demo interface only</strong>. No email was
                sent — this success state shows how the form would behave in a real product.
              </p>
            </div>
          ) : null}

          <div className="space-y-5">
            <FormField
              id="contact-name"
              label="Name"
              required
              autoComplete="name"
              value={form.name}
              onChange={update('name')}
              error={errors.name}
            />
            <FormField
              id="contact-email"
              label="Email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={update('email')}
              error={errors.email}
            />
            <FormField
              id="contact-phone"
              label="Phone (optional)"
              type="tel"
              autoComplete="tel-national"
              value={form.phone}
              onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value.replace(/\D/g, '').slice(0, 10) }))}
              error={errors.phone}
              hint="10-digit Indian mobile number, if you choose to provide one."
            />
            <FormField
              id="contact-message"
              label="Message"
              as="textarea"
              rows={5}
              required
              value={form.message}
              onChange={update('message')}
              error={errors.message}
            />
            <Button type="submit" size="lg" fullWidth>
              Send demo message
            </Button>
          </div>
        </form>
      </div>
    </Container>
  )
}
