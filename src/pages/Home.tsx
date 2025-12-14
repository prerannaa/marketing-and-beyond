import { Link } from 'react-router-dom'

const stats = [
  { label: 'Campaigns Optimized', value: '320+' },
  { label: 'Average ROI Lift', value: '4.6x' },
  { label: 'Industries Served', value: '18' },
  { label: 'Learning Hours Hosted', value: '1.2k' },
]

const services = [
  {
    title: 'Go-to-Market Lab',
    description:
      'Research-backed launch playbooks, audience intelligence, and positioning sprints built for leadership visibility.',
    badge: 'Most requested',
  },
  {
    title: 'Lifecycle Automation',
    description:
      'CRM, nurture, and website personalization flows that harmonize to keep prospects moving and loyalists engaged.',
    badge: 'New in 2025',
  },
  {
    title: 'Revenue Design Council',
    description:
      'Quarterly strategic partnerships where we chair your growth council and orchestrate cross-channel execution.',
  },
]

const insights = [
  {
    title: 'Board-ready Performance Dashboards',
    details: 'A template for translating marketing data into confident leadership conversations.',
  },
  {
    title: 'AI in the Marketing Stack',
    details: 'Practical guardrails for mixing human creativity with automation safely.',
  },
  {
    title: 'Modern Portfolio Thinking',
    details: 'How to balance always-on programs with experimental bets inside one roadmap.',
  },
]

const Home = () => {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <p className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-1 text-xs uppercase tracking-[0.3em] text-slate-500">
            marketing leadership partner
          </p>
          <h1 className="font-display text-4xl leading-tight text-slate-900 md:text-5xl">
            From education to execution, we move brands beyond incremental growth.
          </h1>
          <p className="text-lg text-slate-600">
            Marketing &amp; Beyond helps ambitious companies educate stakeholders, operationalize marketing, and
            showcase performance through beautiful experiences.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="rounded-full bg-sky-300 px-6 py-3 text-sm font-semibold text-slate-900 shadow-soft transition hover:bg-sky-400"
            >
              Schedule a discovery call
            </Link>
            <Link
              to="/portfolio"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-500"
            >
              View recent work
            </Link>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-sky-50 p-8 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Education Series</p>
              <p className="text-2xl font-semibold text-slate-900">Momentum Masterclass</p>
            </div>
            <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
              Weekly
            </span>
          </div>
          <ul className="mt-6 space-y-4 text-sm text-slate-700">
            <li className="flex items-center gap-3 border-b border-slate-200 pb-4">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-wide">Module 01</span>
              Positioning labs for modern buyers
            </li>
            <li className="flex items-center gap-3 border-b border-slate-200 pb-4">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-wide">Module 02</span>
              Revenue storytelling &amp; dashboards
            </li>
            <li className="flex items-center gap-3">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-wide">Module 03</span>
              Automation sandboxes &amp; AI guardrails
            </li>
          </ul>
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl border border-slate-200 bg-sky-50 px-6 py-8">
        <div className="grid gap-5 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-2 px-4 py-3">
              <p className="font-display text-3xl text-slate-900">{stat.value}</p>
              <p className="text-sm uppercase tracking-wide text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Engagement models</p>
          <h2 className="font-display text-3xl text-slate-900">Built for CMOs and founders.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft"
            >
              {service.badge && (
                <span className="mb-4 inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
                  {service.badge}
                </span>
              )}
              <h3 className="font-display text-xl text-slate-900">{service.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{service.description}</p>
              <Link to="/contact" className="mt-6 inline-flex text-sm font-semibold text-sky-700">
                Talk to our team →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50 p-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Educational snapshots</p>
            <h2 className="font-display text-3xl text-slate-900">Popular frameworks from the studio.</h2>
          </div>
          <Link to="/education" className="text-sm font-semibold text-sky-700">
            Browse full library →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {insights.map((insight) => (
            <article key={insight.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Playbook</p>
              <h3 className="mt-3 font-display text-xl text-slate-900">{insight.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{insight.details}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home

