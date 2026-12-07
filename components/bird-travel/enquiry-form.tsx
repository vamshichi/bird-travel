'use client'

import { FormEvent, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

export function EnquiryForm() {
  const [notice, setNotice] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const destination = String(form.get('destination') ?? '').trim()
    const details = String(form.get('details') ?? '').trim()
    const subject = encodeURIComponent(`Travel enquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nDestination: ${destination}\n\nA little more about the trip:\n${details}`)
    setNotice('Your email app should open with your enquiry. No booking has been made.')
    window.location.href = `mailto:sales@birdtravel.co.uk?subject=${subject}&body=${body}`
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-heading"><p className="form-kicker">A GOOD PLACE TO START</p><p className="text-sm leading-relaxed text-muted-foreground">Tell us a little about the trip you have in mind.</p></div>
      <div className="form-grid mt-7 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <label className="form-field">Your name<input name="name" autoComplete="name" required maxLength={100} placeholder="How should we address you?" /></label>
        <label className="form-field">Email address<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
        <label className="form-field sm:col-span-2">Where would you like to go?<input name="destination" maxLength={150} placeholder="A destination, route or ‘not sure yet’" /></label>
        <label className="form-field sm:col-span-2">Anything else we should know?<textarea name="details" rows={3} maxLength={1500} placeholder="Dates, travellers, or what matters most to you" /></label>
      </div>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button className="button button-dark" type="submit">Prepare my enquiry <ArrowUpRight size={16} aria-hidden="true" /></button>
        <p className="text-xs text-muted-foreground">Opens an email draft to Bird Travel</p>
      </div>
      <p role="status" aria-live="polite" className="mt-4 text-xs text-muted-foreground">{notice}</p>
      <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">This concept does not transmit or store your details. Your email is only shared when you choose to send the draft from your email app.</p>
    </form>
  )
}
