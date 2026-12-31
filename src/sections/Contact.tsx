import { CheckCircle2, Instagram, Mail, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import { contactFormEndpoint, githubProfileUrl, profile } from '../data/profile'

type Fields = { name: string; email: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent' }
  | { kind: 'mailto' }
  | { kind: 'error'; message: string }

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(v: Fields): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name (at least 2 characters).'
  if (!emailRe.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.'
  else if (v.message.length > 2000) e.message = 'Message must be 2000 characters or fewer.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState<Fields>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  const set = (k: keyof Fields) => (ev: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    if (!contactFormEndpoint) {
      // No backend configured: open the visitor's email app. Nothing is sent from this site.
      const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`)
      const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus({ kind: 'mailto' })
      return
    }

    setStatus({ kind: 'submitting' })
    try {
      const res = await fetch(contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      })
      if (!res.ok) throw new Error()
      setStatus({ kind: 'sent' })
      setValues({ name: '', email: '', message: '' })
    } catch {
      setStatus({
        kind: 'error',
        message: `Your message could not be sent. Please email me directly at ${profile.email}.`,
      })
    }
  }

  const fieldErr = (k: keyof Fields) =>
    errors[k] && (
      <p id={`${k}-error`} className="mt-1 text-sm text-red-700 dark:text-red-400">
        {errors[k]}
      </p>
    )

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's talk"
      intro="Open to conversations about backend development, internships and collaboration."
      tinted
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <ul className="space-y-4">
            <li>
              <a href={`mailto:${profile.email}`} className="card flex items-center gap-3 p-4 hover:border-brand">
                <Mail size={20} className="text-accent" aria-hidden />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">Email</span>
                  {profile.email}
                </span>
              </a>
            </li>
            <li>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex items-center gap-3 p-4 hover:border-brand"
              >
                <LinkedinIcon className="text-accent" />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">LinkedIn</span>
                  {profile.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '')}
                </span>
              </a>
            </li>
            <li>
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex items-center gap-3 p-4 hover:border-brand"
              >
                <Instagram size={20} className="text-accent" aria-hidden />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">Instagram</span>
                  @kunj._.kachhadiya11
                </span>
              </a>
            </li>
            <li>
              {githubProfileUrl ? (
                <a
                  href={githubProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card flex items-center gap-3 p-4 hover:border-brand"
                >
                  <GithubIcon className="text-accent" />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted">GitHub</span>
                    {githubProfileUrl.replace('https://', '')}
                  </span>
                </a>
              ) : (
                <div className="card flex items-center gap-3 border-dashed p-4 text-muted">
                  <GithubIcon />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider">GitHub</span>
                    Profile link coming soon
                  </span>
                </div>
              )}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} noValidate className="card space-y-4 p-6" aria-label="Contact form">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                className="input"
                value={values.name}
                onChange={set('name')}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {fieldErr('name')}
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className="input"
                value={values.email}
                onChange={set('email')}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {fieldErr('email')}
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="input resize-y"
                value={values.message}
                onChange={set('message')}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {fieldErr('message')}
            </div>

            <button type="submit" className="btn-primary" disabled={status.kind === 'submitting'}>
              <Send size={16} aria-hidden />
              {status.kind === 'submitting' ? 'Sending…' : contactFormEndpoint ? 'Send message' : 'Open in email app'}
            </button>

            {!contactFormEndpoint && status.kind === 'idle' && (
              <p className="text-xs text-muted">
                This form opens your email app with the message prefilled. Nothing is sent from this website.
              </p>
            )}

            <div aria-live="polite">
              {status.kind === 'sent' && (
                <p className="flex items-center gap-2 text-sm text-brand">
                  <CheckCircle2 size={16} aria-hidden /> Thanks — your message was sent.
                </p>
              )}
              {status.kind === 'mailto' && (
                <p className="text-sm text-muted">
                  Your email app should have opened. If it didn't, write to{' '}
                  <a className="text-brand underline" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                  .
                </p>
              )}
              {status.kind === 'error' && <p className="text-sm text-red-700 dark:text-red-400">{status.message}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
