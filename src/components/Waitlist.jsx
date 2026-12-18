import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'zzinmatjip.waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlistEmails() {
  const savedEmails = window.localStorage.getItem(STORAGE_KEY)
  if (savedEmails === null) return []

  const parsedEmails = JSON.parse(savedEmails)
  if (
    !Array.isArray(parsedEmails) ||
    parsedEmails.some((savedEmail) => typeof savedEmail !== 'string')
  ) {
    throw new TypeError('Invalid waitlist data')
  }

  return parsedEmails
}

function loadWaitlist() {
  try {
    return { emails: readWaitlistEmails(), storageError: false }
  } catch {
    return { emails: [], storageError: true }
  }
}

function Waitlist() {
  const [waitlist, setWaitlist] = useState(loadWaitlist)
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState('')
  const [feedbackType, setFeedbackType] = useState('status')

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setFeedback(content.waitlist.error)
      setFeedbackType('error')
      return
    }

    try {
      const emails = readWaitlistEmails()
      const alreadyRegistered = emails.some(
        (savedEmail) => savedEmail.trim().toLowerCase() === normalizedEmail,
      )

      if (!alreadyRegistered) {
        emails.push(normalizedEmail)
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(emails))
      }

      setWaitlist({ emails, storageError: false })
      setFeedback(content.waitlist.done)
      setFeedbackType('status')
      setEmail('')
    } catch {
      setWaitlist((current) => ({ ...current, storageError: true }))
      setFeedback(content.waitlist.storageError)
      setFeedbackType('error')
    }
  }

  const visibleFeedback =
    feedback || (waitlist.storageError ? content.waitlist.storageError : '')
  const visibleFeedbackType = feedback ? feedbackType : 'error'

  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-inner page-width">
        <p className="eyebrow">{content.waitlist.eyebrow}</p>
        <h2>{content.waitlist.title}</h2>
        <p className="waitlist-description">{content.waitlist.description}</p>

        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label className="visually-hidden" htmlFor="waitlist-email">
            {content.waitlist.emailLabel}
          </label>
          <input
            id="waitlist-email"
            name="email"
            type="text"
            inputMode="email"
            autoComplete="email"
            placeholder={content.waitlist.emailPlaceholder}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button type="submit">{content.waitlist.submit}</button>
        </form>

        <p className="waitlist-privacy">{content.waitlist.privacy}</p>
        {visibleFeedback && (
          <p className={`waitlist-feedback waitlist-feedback-${visibleFeedbackType}`} role={visibleFeedbackType === 'error' ? 'alert' : 'status'}>
            {visibleFeedback}
          </p>
        )}
        <p className="waitlist-count" aria-live="polite">
          {content.waitlist.count.replace('{count}', String(waitlist.emails.length))}
        </p>
      </div>
    </section>
  )
}

export default Waitlist
