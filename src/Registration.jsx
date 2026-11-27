import { Check, CheckCircle2, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

const contactFields = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name', placeholder: 'Alex Morgan' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', placeholder: 'alex@example.com' },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', placeholder: '+32 470 12 34 56' },
]

const steps = ['Details', 'Track', 'Review']
const titles = ['Your details', 'Choose your track', 'Review your registration', 'Registration complete']

const primaryButton = 'min-h-11 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-bold text-[#171b11] transition-colors hover:bg-[#add73d]'
const secondaryButton = 'min-h-11 rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-black/5'

function validateDetails(details) {
  const errors = {}
  const phoneDigits = details.phone.replace(/\D/g, '').length

  if (!details.name.trim()) errors.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
    errors.email = 'Enter an email address like alex@example.com.'
  }
  if (!/^\+?[\d().\s-]+$/.test(details.phone.trim()) || phoneDigits < 7 || phoneDigits > 15) {
    errors.phone = 'Enter a phone number with 7 to 15 digits.'
  }

  return errors
}

export default function Registration({ track, onClose, tracks }) {
  const id = useId()
  const dialogRef = useRef(null)
  const titleRef = useRef(null)
  const pendingErrorFocus = useRef(null)
  const [step, setStep] = useState(0)
  const [details, setDetails] = useState({ name: '', email: '', phone: '' })
  const [selectedTrack, setSelectedTrack] = useState(track ?? '')
  const [errors, setErrors] = useState({})
  const trackInfo = tracks.find(({ id }) => id === selectedTrack)

  useEffect(() => {
    const dialog = dialogRef.current
    const opener = document.activeElement
    const pageStyle = document.documentElement.style
    const previousOverflow = pageStyle.overflow

    dialog.showModal()
    pageStyle.overflow = 'hidden'

    return () => {
      dialog.close()
      pageStyle.overflow = previousOverflow
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    titleRef.current.focus()
  }, [step])

  useEffect(() => {
    if (!pendingErrorFocus.current) return

    document.getElementById(pendingErrorFocus.current)?.focus()
    pendingErrorFocus.current = null
  }, [errors])

  function goToStep(nextStep) {
    setErrors({})
    setStep(nextStep)
  }

  function updateDetail(event) {
    const { name, value } = event.target
    setDetails(previous => ({ ...previous, [name]: value }))
    setErrors(previous => ({ ...previous, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (step === 0) {
      const nextErrors = validateDetails(details)
      const firstInvalid = Object.keys(nextErrors)[0]

      if (firstInvalid) {
        pendingErrorFocus.current = `${id}-${firstInvalid}`
        setErrors(nextErrors)
        return
      }
    }

    if (step === 1 && !trackInfo) {
      pendingErrorFocus.current = `${id}-track-${tracks[0].id}`
      setErrors({ track: 'Choose a track to continue.' })
      return
    }

    goToStep(step + 1)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${id}-title`}
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-[1.75rem] border border-[var(--line)] bg-[var(--paper)] p-0 text-[var(--ink)] shadow-2xl backdrop:bg-black/70"
    >
      <div className="p-5 sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-[var(--muted)]">TechCamp 2026 registration</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--line)] transition-colors hover:bg-black/5"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>

        {step < steps.length && (
          <ol aria-label="Registration progress" className="mb-6 grid grid-cols-3 gap-1.5 sm:gap-3">
            {steps.map((label, index) => (
              <li
                key={label}
                aria-current={index === step ? 'step' : undefined}
                className="flex min-w-0 items-center gap-1.5 text-sm font-semibold sm:gap-2"
              >
                <span
                  aria-hidden="true"
                  className={`grid size-7 shrink-0 place-items-center rounded-full border border-[var(--line)] ${
                    index <= step ? 'bg-[var(--accent)] text-[#171b11]' : 'text-[var(--muted)]'
                  }`}
                >
                  {index < step ? <Check size={15} /> : index + 1}
                </span>
                {index < step && <span className="sr-only">Completed</span>}
                {label}
              </li>
            ))}
          </ol>
        )}

        {step === 3 && (
          <div className="mb-4 grid size-14 place-items-center rounded-full bg-[var(--accent)] text-[#171b11]">
            <CheckCircle2 aria-hidden="true" size={29} />
          </div>
        )}

        <h2 ref={titleRef} id={`${id}-title`} tabIndex={-1} className="text-3xl leading-tight font-bold tracking-tight">
          {titles[step]}
        </h2>

        {step === 3 ? (
          <>
            <p className="mt-3 break-words text-[var(--muted)]">
              Thanks, {details.name.trim()}. You’ve completed the registration demo for {trackInfo.title}.
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">This classroom demo uses your details in this tab only.</p>
            <button type="button" onClick={onClose} className={`${primaryButton} mt-6 w-full sm:w-auto`}>
              Done
            </button>
          </>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-3">
            {step === 0 && (
              <>
                <p className="text-[var(--muted)]">Enter your contact information. All fields are required.</p>
                <div className="mt-5 grid gap-4">
                  {contactFields.map(({ name, label, type, autoComplete, placeholder }) => (
                    <div key={name}>
                      <label htmlFor={`${id}-${name}`} className="mb-1.5 block text-sm font-semibold">
                        {label}
                      </label>
                      <input
                        id={`${id}-${name}`}
                        name={name}
                        type={type}
                        autoComplete={autoComplete}
                        value={details[name]}
                        placeholder={placeholder}
                        onChange={updateDetail}
                        required
                        aria-invalid={Boolean(errors[name])}
                        aria-describedby={errors[name] ? `${id}-${name}-error` : undefined}
                        className="min-h-11 w-full rounded-xl border border-[#767a70] bg-white px-3.5 py-2 text-base placeholder:text-[#666a60] aria-invalid:border-[#b02922]"
                      />
                      {errors[name] && (
                        <p id={`${id}-${name}-error`} className="mt-1.5 text-sm font-medium text-[#a0211a]">
                          {errors[name]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {step === 1 && (
              <fieldset aria-describedby={errors.track ? `${id}-track-error` : undefined} className="min-w-0">
                <legend className="text-[var(--muted)]">Pick one track for the three days of camp.</legend>
                <div className="mt-5 grid gap-2.5">
                  {tracks.map(({ id: trackId, title }) => (
                    <label
                      key={trackId}
                      className="flex min-h-13 cursor-pointer items-center gap-3 rounded-xl border border-[#767a70] bg-white px-3.5 py-3 font-semibold transition-colors has-checked:border-[#546e1f] has-checked:bg-[#edf7d7] hover:bg-[#f4f8ec]"
                    >
                      <input
                        id={`${id}-track-${trackId}`}
                        name="track"
                        type="radio"
                        value={trackId}
                        checked={selectedTrack === trackId}
                        required
                        aria-invalid={Boolean(errors.track)}
                        aria-describedby={errors.track ? `${id}-track-error` : undefined}
                        onChange={event => {
                          setSelectedTrack(event.target.value)
                          setErrors({})
                        }}
                        className="size-4 shrink-0 accent-[#456014]"
                      />
                      {title}
                    </label>
                  ))}
                </div>
                {errors.track && <p id={`${id}-track-error`} className="mt-2 text-sm font-medium text-[#a0211a]">{errors.track}</p>}
              </fieldset>
            )}

            {step === 2 && (
              <>
                <p className="text-[var(--muted)]">Check your details and track before you confirm.</p>
                <div className="mt-5 divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-white">
                  <div className="p-4">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <h3 className="font-bold">Contact information</h3>
                      <button type="button" onClick={() => goToStep(0)} className="min-h-11 rounded-md px-1 text-sm font-semibold underline underline-offset-4">
                        Edit details
                      </button>
                    </div>
                    <dl className="grid gap-2 text-sm">
                      {contactFields.map(({ name, label }) => (
                        <div key={name} className="grid gap-1 sm:grid-cols-[7rem_minmax(0,1fr)]">
                          <dt className="text-[var(--muted)]">{label}</dt>
                          <dd className="min-w-0 break-words font-medium">{details[name].trim()}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-2">
                    <div>
                      <h3 className="text-sm text-[var(--muted)]">Track</h3>
                      <p className="font-semibold">{trackInfo.title}</p>
                    </div>
                    <button type="button" onClick={() => goToStep(1)} className="min-h-11 shrink-0 rounded-md px-1 text-sm font-semibold underline underline-offset-4">
                      Edit track
                    </button>
                  </div>
                </div>
                <p className="mt-4 text-sm text-[var(--muted)]">This classroom demo uses your details in this tab only.</p>
              </>
            )}

            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              {step > 0 && (
                <button type="button" onClick={() => goToStep(step - 1)} className={secondaryButton}>
                  Back
                </button>
              )}
              <button type="submit" className={primaryButton}>
                {step === 2 ? 'Confirm registration' : 'Continue'}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  )
}
