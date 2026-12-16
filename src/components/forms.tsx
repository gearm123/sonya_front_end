import { createContext, useContext, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { siteInfo } from '../content/siteInfo'
import { PAGES } from '../content/pages'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'
import { telHref, whatsappHref } from './links'

type Errors = Record<string, string>
const ErrorsContext = createContext<Errors>({})

const PHONE_PATTERN = '[0-9+\\-\\s()]{7,}'

const controlCls =
  'min-h-11 w-full rounded-lg border border-navy/20 bg-white px-4 py-2.5 text-ink focus-visible:outline-2 focus-visible:outline-gold aria-[invalid=true]:border-red-600'

interface FieldProps {
  name: string
  label: string
  type?: 'text' | 'tel' | 'email'
  as?: 'input' | 'select' | 'textarea'
  required?: boolean
  optionalLabel?: string
  options?: { value: string; label: string }[]
  placeholder?: string
  idPrefix: string
}

export function Field({ name, label, type = 'text', as = 'input', required, optionalLabel, options, placeholder, idPrefix }: FieldProps) {
  const error = useContext(ErrorsContext)[name]
  const id = `${idPrefix}-${name}`
  const common = {
    id,
    name,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
    className: controlCls,
  }
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-medium text-navy">
        {label} {!required && optionalLabel && <span className="font-normal text-ink/70">{optionalLabel}</span>}
      </label>
      {as === 'select' ? (
        <select {...common} defaultValue="">
          <option value="" disabled>{placeholder}</option>
          {options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : as === 'textarea' ? (
        <textarea {...common} rows={4} />
      ) : (
        <input
          {...common}
          type={type}
          autoComplete={type === 'tel' ? 'tel' : type === 'email' ? 'email' : name === 'name' ? 'name' : undefined}
          {...(type === 'tel' ? { pattern: PHONE_PATTERN, inputMode: 'tel' as const } : {})}
        />
      )}
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  )
}

export function CheckGroup({
  name, legend, options, type = 'checkbox', idPrefix,
}: {
  name: string
  legend: string
  options: { value: string; label: string }[]
  type?: 'checkbox' | 'radio'
  idPrefix: string
}) {
  return (
    <fieldset>
      <legend className="mb-2 font-medium text-navy">{legend}</legend>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {options.map((o) => (
          <label key={o.value} className="flex min-h-11 items-center gap-2">
            <input
              type={type}
              name={name}
              value={o.value}
              id={`${idPrefix}-${name}-${o.value}`}
              defaultChecked={type === 'radio' && o === options[0]}
              className="size-4 accent-navy"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/**
 * Netlify Form. The <form> (with data-netlify, honeypot and hidden form-name) is in the
 * prerendered HTML so Netlify detects it at deploy time; on the client it is submitted
 * with fetch and replaced by an inline success message.
 */
export function NetlifyForm({ name, children }: { name: string; children: ReactNode }) {
  const { t, locale } = useLanguage()
  const f = PAGES[locale].form
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Errors>({})

  function validate(form: HTMLFormElement): Errors {
    const result: Errors = {}
    for (const el of Array.from(form.elements)) {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) continue
      if (!el.name || el.validity.valid) continue
      if (el.validity.valueMissing) {
        result[el.name] = el.name === 'consent' ? f.consentRequired : f.required
      } else if (el.type === 'email') result[el.name] = f.invalidEmail
      else if (el.type === 'tel') result[el.name] = f.invalidPhone
    }
    return result
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      return
    }
    setStatus('sending')
    try {
      const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString()
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-2xl border border-gold/50 bg-white p-6">
        <p className="text-lg font-bold text-navy">{f.successTitle}</p>
        <p className="mt-1 text-ink/80">{f.successText}</p>
      </div>
    )
  }

  return (
    <ErrorsContext.Provider value={errors}>
      <form
        name={name}
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={onSubmit}
        noValidate
        className="space-y-5"
      >
        <input type="hidden" name="form-name" value={name} />
        <input type="hidden" name="language" value={locale} />
        <p hidden>
          <label>
            Don’t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>

        {children}

        <div>
          <label className="flex min-h-11 items-start gap-2">
            <input
              type="checkbox"
              name="consent"
              value="yes"
              required
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? `${name}-consent-error` : undefined}
              className="mt-1 size-5 accent-navy"
            />
            <span>
              {f.consentPre}
              <Link className="text-navy underline" to={pathFor('privacy', locale)}>{f.consentLink}</Link>
              {f.consentPost}
            </span>
          </label>
          {errors.consent && <p id={`${name}-consent-error`} className="mt-1 text-sm text-red-700">{errors.consent}</p>}
        </div>

        {status === 'error' && (
          <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800">
            <p>{f.errorText} {f.errorCall}</p>
            <p className="mt-1 flex flex-wrap gap-x-4 font-medium">
              <a dir="ltr" className="underline" href={telHref(siteInfo.phones.mobile)}>{siteInfo.phones.mobile}</a>
              <a className="underline" href={whatsappHref(t.whatsapp.message)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-full bg-gold px-8 py-3 font-medium text-navy hover:brightness-95 disabled:opacity-60"
        >
          {status === 'sending' ? f.sending : f.submit}
        </button>
      </form>
    </ErrorsContext.Provider>
  )
}
