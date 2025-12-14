const caseStudies = [
  {
    client: 'Northwind Health',
    industry: 'Healthcare SaaS',
    summary: 'Rebuilt their demand engine with a learning-first content series and conversion-ready site.',
    impact: ['6.2x pipeline velocity', '42% lift in SQL quality', 'Education audience 3x YoY'],
  },
  {
    client: 'Vista Mobility',
    industry: 'Logistics & Mobility',
    summary: 'Unified brand, product marketing, and partner experience inside a single digital platform.',
    impact: ['Brand sentiment +28pts', 'Partner activation +64%', 'Site CVR +1.8pp'],
  },
  {
    client: 'Foundry Capital',
    industry: 'Financial Services',
    summary: 'Developed a premium insights hub with gated research, podcasts, and curated events.',
    impact: ['Subscriber base +310%', 'Avg. session time 7m', 'Enterprise pipeline +38%'],
  },
]

const logos = ['Aurora Labs', 'Bluefin Robotics', 'LumenPay', 'Helix Retail', 'Brightline Solar', 'NovaPulse AI']

const Portfolio = () => {
  return (
    <div className="space-y-16">
      <section className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Portfolio</p>
        <h1 className="font-display text-4xl text-slate-900">Proof that education-first marketing converts.</h1>
        <p className="text-lg text-slate-600">
          Every engagement blends strategy, design, and enablement. Here are a few stories that show how we create
          durable growth engines.
        </p>
      </section>

      <section className="grid gap-6">
        {caseStudies.map((study) => (
          <article key={study.client} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{study.industry}</p>
                <h3 className="font-display text-3xl text-slate-900">{study.client}</h3>
              </div>
              <button className="w-full rounded-full border border-slate-300 px-6 py-2 text-sm font-semibold text-slate-900 transition hover:border-slate-500 md:w-auto">
                Request full case study
              </button>
            </div>
            <p className="mt-4 text-sm text-slate-600">{study.summary}</p>
            <ul className="mt-6 grid gap-3 text-sm text-slate-700 md:grid-cols-3">
              {study.impact.map((item) => (
                <li key={item} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Trusted by teams at</p>
        <div className="grid gap-4 text-lg font-semibold text-slate-900 sm:grid-cols-2 md:grid-cols-3">
          {logos.map((logo) => (
            <div key={logo} className="rounded-2xl border border-slate-200 bg-white px-4 py-5">
              {logo}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Portfolio

