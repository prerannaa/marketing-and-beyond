const modules = [
  {
    title: 'Strategic Narrative Studio',
    level: 'Advanced',
    description:
      'Hands-on labs where teams rebuild their positioning narrative with customer proof and financial rigor.',
    outcomes: ['Narrative scorecards', 'Executive storytelling kit', 'Sales enablement templates'],
  },
  {
    title: 'Pipeline Intelligence Intensive',
    level: 'Core',
    description: 'Translate messy marketing data into a single-glance pipeline intelligence cockpit.',
    outcomes: ['Measurement blueprint', 'Attribution guardrails', 'Automation handoff plan'],
  },
  {
    title: 'Always-On Experience Design',
    level: 'Core',
    description: 'Design modular journeys that scale from onboarding to advocacy with personalization baked in.',
    outcomes: ['Journey choreography', 'Experiment backlog', 'Service-level metrics'],
  },
]

const workshops = [
  {
    date: 'Jan 14',
    name: 'Revenue Council Lab',
    focus: 'Hands-on workshop for marketing and finance leaders to align on next-quarter bets.',
  },
  {
    date: 'Feb 3',
    name: 'AI + Creative Sprint',
    focus: 'Two-hour sprint to prototype AI-assisted content ops with clear governance.',
  },
  {
    date: 'Mar 11',
    name: 'Portfolio Planning Clinic',
    focus: 'Small-group coaching to balance foundational programs with experimental initiatives.',
  },
]

const resources = [
  {
    title: 'Modern Marketing Curriculum',
    length: '12 lessons',
    description: 'A structured learning path for new marketing hires across demand, brand, and digital.',
  },
  {
    title: 'Executive Enablement Packs',
    length: '8 templates',
    description: 'Slide and memo templates that make it easy to present marketing updates to your board.',
  },
  {
    title: 'Automation Readiness Checklist',
    length: '20-minute read',
    description: 'A pragmatic checklist that ensures your data, people, and processes are automation-ready.',
  },
]

const Education = () => {
  return (
    <div className="space-y-16">
      <section className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Learning hub</p>
        <h1 className="font-display text-4xl text-slate-900">Education that turns curiosity into capability.</h1>
        <p className="text-lg text-slate-600">
          We design modern marketing education for teams that need to move fast, sell ideas upstream, and implement
          confidently. Each program mixes research, playbooks, and guided experimentation.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {modules.map((module) => (
          <article key={module.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{module.level}</p>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs text-sky-700">Team cohort</span>
            </div>
            <h3 className="mt-4 font-display text-2xl text-slate-900">{module.title}</h3>
            <p className="mt-3 text-sm text-slate-600">{module.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {module.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-center gap-2">
                  <span className="text-sky-500">▹</span>
                  {outcome}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="space-y-6 rounded-3xl border border-slate-200 bg-gradient-to-r from-sky-50 to-slate-50 p-8">
        <div className="flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Live workshops</p>
          <h2 className="font-display text-3xl text-slate-900">Upcoming sessions</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {workshops.map((workshop) => (
            <article key={workshop.name} className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="font-display text-3xl text-slate-900">{workshop.date}</p>
              <h3 className="text-lg font-semibold text-slate-900">{workshop.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{workshop.focus}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Resource library</p>
          <h2 className="font-display text-3xl text-slate-900">Download-ready content.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {resources.map((resource) => (
            <article key={resource.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{resource.length}</p>
              <h3 className="mt-3 font-display text-xl text-slate-900">{resource.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{resource.description}</p>
              <button className="mt-4 text-sm font-semibold text-sky-700 underline-offset-2 hover:underline">
                Save to workspace
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Education

