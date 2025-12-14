import { useState } from 'react'
import type { FormEvent } from 'react'

const Contact = () => {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="space-y-16">
      <section className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Contact</p>
        <h1 className="font-display text-4xl text-slate-900">Let&apos;s design your next chapter.</h1>
        <p className="text-lg text-slate-600">
          Whether you need educational programming, a full-funnel marketing partner, or a fractional leadership team,
          we tailor engagements for ambitious goals.
        </p>
      </section>

      <section className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-700">
              Full name
              <input
                required
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-sky-300 focus:outline-none"
                type="text"
                placeholder="Alex Morgan"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              Company email
              <input
                required
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-sky-300 focus:outline-none"
                type="email"
                placeholder="alex@company.com"
              />
            </label>
          </div>
          <label className="space-y-2 text-sm text-slate-700">
            Company
            <input
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-sky-300 focus:outline-none"
              type="text"
              placeholder="Company name"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            What can we help you build?
            <select
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-sky-300 focus:outline-none"
              defaultValue=""
            >
              <option value="" disabled>
                Choose a focus area
              </option>
              <option value="education">Education program</option>
              <option value="portfolio">Portfolio redesign</option>
              <option value="growth">Growth &amp; lifecycle</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            Message
            <textarea
              required
              className="min-h-[140px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-sky-300 focus:outline-none"
              placeholder="Tell us about your goals, timelines, and success metrics..."
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-sky-300 px-6 py-3 text-sm font-semibold text-slate-900 shadow-soft transition hover:bg-sky-400"
          >
            Submit inquiry
          </button>
          {submitted && (
            <p className="text-sm text-sky-700">Thank you! A strategist will reply within one business day.</p>
          )}
        </form>

        <aside className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50 p-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Studio hours</p>
            <p className="mt-2 text-lg text-slate-900">Mon – Thu · 9am – 6pm EST</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Email</p>
            <a className="mt-2 block text-lg text-slate-900 hover:text-sky-700" href="mailto:hello@marketingandbeyond.com">
              hello@marketingandbeyond.com
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Phone</p>
            <p className="mt-2 text-lg text-slate-900">+1 (646) 555-0119</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Offices</p>
            <ul className="mt-2 space-y-2 text-slate-900">
              <li>New York · HQ</li>
              <li>Toronto · R&amp;D</li>
              <li>Lisbon · Creative studio</li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  )
}

export default Contact

