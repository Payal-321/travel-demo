import { useState } from 'react'
import { CheckCircle2, Mail } from 'lucide-react'
import Button from '../common/Button.jsx'
import { inputClasses } from '../common/FormField.jsx'
import { validateEmail } from '../../utils/validators.js'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const emailError = validateEmail(email)
    if (emailError) {
      setError(emailError)
      return
    }
    setError('')
    setSubscribed(true)
    setEmail('')
  }

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-xl">
      {subscribed ? (
        <p role="status" className="flex items-start justify-center gap-2 rounded-xl border border-teal/40 bg-teal/10 px-4 py-3 text-sm text-ink">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
          You’re “subscribed” in this demo — no email was sent and no address was stored anywhere.
        </p>
      ) : (
        <>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'newsletter-error' : undefined}
                className={inputClasses}
              />
            </div>
            <Button type="submit" variant="gold">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Subscribe
            </Button>
          </div>
          {error ? (
            <p id="newsletter-error" role="alert" className="mt-2 text-sm text-red-700">
              ⚠ {error}
            </p>
          ) : null}
          <p className="mt-3 text-xs text-muted">
            Demo newsletter — the form demonstrates validation and a success state only.
          </p>
        </>
      )}
    </form>
  )
}
