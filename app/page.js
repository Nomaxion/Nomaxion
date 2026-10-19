export default function Page() {
  const storeBadges = [
    {
      href: "https://apps.apple.com/ca/app/nomaxion/id6803583482",
      src: "https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83",
      alt: "Download Nomaxion on the App Store",
      className: "h-[50px] w-auto",
    },
    {
      href: "https://play.google.com/store/apps/details?id=com.Nomaxion.app",
      src: "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png",
      alt: "Get Nomaxion on Google Play",
      className: "h-[74px] w-auto",
    },
  ];

  const appLinks = (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-label="Download Nomaxion">
      {storeBadges.map((store) => (
        <a key={store.href} href={store.href} target="_blank" rel="noopener noreferrer" aria-label={store.alt} className="inline-flex items-center transition hover:opacity-80">
          <img src={store.src} alt={store.alt} className={store.className} />
        </a>
      ))}
    </div>
  );

  const pillars = [
    {
      title: "Execution Control",
      body: "Turn critical workflows into controlled field actions with live gates, approvals, and traceable decision points.",
    },
    {
      title: "Compliance Embedded",
      body: "Bring permits, QA/QC, environmental controls, and hold points into one operating layer.",
    },
    {
      title: "Real-Time Visibility",
      body: "Give leadership, inspectors, contractors, and authorities a shared source of truth without adding friction to the field.",
    },
  ];

  const outcomes = [
    "Reduce preventable field errors before they become incidents, delays, or rework.",
    "Create defensible records of who authorized what, when, and under which conditions.",
    "Standardize complex workflows across projects, sites, contractors, and authorities.",
    "Improve readiness for audits, investigations, closeout, and executive reporting.",
  ];

  const industries = [
    "General construction and capital projects",
    "Energy, industrial, and utility operations",
    "Municipal infrastructure and public works",
    "Any regulated or procedure-driven operational environment",
    "Pipeline Construction",
    "Facility & Midstream",
    "Offshore Oil & Gas",
    "Logistics & Trucking",
    "Civil Construction",
    "Residential Construction / Home Building",
    "Municipal Operations",
    "Mining",
    "Hydrovac / Hydro Excavation",
    "Mechanical / Heavy-Duty",
    "Electrical",
    "General / Other",
  ];

  const workflow = [
    {
      step: "01",
      title: "Configure the logic",
      body: "Define required controls, prerequisites, approvals, and escalation paths for each workflow.",
    },
    {
      step: "02",
      title: "Execute in the field",
      body: "Supervisors, inspectors, contractors, and authorities interact through role-based workflows built for actual operations.",
    },
    {
      step: "03",
      title: "Verify every transition",
      body: "Work cannot proceed unless required conditions are met, documented, and formally authorized.",
    },
    {
      step: "04",
      title: "Retain a defensible record",
      body: "Every gate, instruction, acknowledgment, hold, release, and closeout action is preserved in a structured audit trail.",
    },
  ];

  const stats = [
    { label: "Controlled workflows", value: "12" },
    { label: "Required approvals", value: "4" },
    { label: "Live execution state", value: "Active" },
    { label: "Audit record", value: "Complete" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Nomaxion"
              className="h-14 w-auto object-contain"
            />
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <a
              href="mailto:contact@nomaxion.com"
              className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
            >
              EMAIL
            </a>
            <a
              href="tel:+12508014100"
              className="rounded-2xl bg-white px-4 py-2 text-sm font-medium text-black transition hover:opacity-90"
            >
              CALL
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at top, rgba(255,255,255,0.16), transparent 32%)",
          }}
        />
        <div className="absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <img
  src="/nomaxion-logo.png"
  alt="Nomaxion"
  className="mb-4 h-32 md:h-40 w-auto object-contain"
/>

              <div className="mb-5 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/70">
                VERIFICATION INFRASTRUCTURE
              </div>

              <h1 className="max-w-5xl text-4xl font-semibold tracking-tight md:text-5xl">
                Controlled execution for high consequence work.
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/72 md:text-2xl md:leading-9">
                Nomaxion embeds compliance, verification, and accountability directly
                into operations so work proceeds only when required conditions are met.
              </p>

              <p className="mt-6 max-w-2xl text-base leading-7 text-white/56 md:text-lg">
                Built for construction, infrastructure, industrial operations, public
                works, and any environment where execution must follow defined controls,
                approvals, and traceable decision logic.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="mailto:contact@nomaxion.com"
                  className="rounded-2xl bg-white px-6 py-4 text-center text-sm font-medium text-black transition hover:opacity-90"
                >
                  EMAIL
                </a>
                <a
                  href="tel:+12508014100"
                  className="rounded-2xl border border-white/20 px-6 py-4 text-center text-sm font-medium text-white transition hover:bg-white/5"
                >
                  CALL
                </a>
              </div>

              <div className="mt-8">{appLinks}</div>

              <div className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/65">
                  Role-based execution authority
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/65">
                  Defensible audit history
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/65">
                  Embedded compliance logic
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/65">
                  Shared operational visibility
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/40 backdrop-blur-sm">
              <div className="rounded-[1.5rem] border border-white/10 bg-neutral-900 p-5">
                <div className="flex items-center justify-between">
                  <div className="text-lg font-medium">Controlled workflow overview</div>
                  <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-emerald-300">
                    Live
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {stats.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                      <div className="text-xs uppercase tracking-[0.18em] text-white/40">
                        {item.label}
                      </div>
                      <div className="mt-2 text-2xl font-semibold">{item.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-[0.18em] text-white/40">
                    Execution state
                  </div>
                  <div className="mt-3 space-y-3">
                    <div className="flex items-center justify-between text-sm text-white/70">
                      <span>Prerequisites verified</span>
                      <span>100%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div className="h-2 w-full rounded-full bg-white/80" />
                    </div>

                    <div className="flex items-center justify-between text-sm text-white/70">
                      <span>Authority approvals complete</span>
                      <span>100%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div className="h-2 w-full rounded-full bg-white/80" />
                    </div>

                    <div className="flex items-center justify-between text-sm text-white/70">
                      <span>Audit continuity retained</span>
                      <span>100%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div className="h-2 w-full rounded-full bg-white/80" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 max-w-3xl text-sm leading-7 text-white/50">
            Nomaxion ensures work only proceeds when required conditions are met,
            documented, and authorized.
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <div className="text-sm uppercase tracking-[0.22em] text-white/45">
              Core capabilities
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              Built to govern execution, not just document it.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
              >
                <div className="text-xl font-medium">{pillar.title}</div>
                <p className="mt-4 text-base leading-7 text-white/62">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <div className="text-sm uppercase tracking-[0.22em] text-white/45">
              Workflow
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              A controlled path from logic to field action.
            </h2>

            <div className="mt-10 space-y-4">
              {workflow.map((item) => (
                <div
                  key={item.step}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5"
                >
                  <div className="text-sm tracking-[0.18em] text-white/40">
                    {item.step}
                  </div>
                  <div className="mt-2 text-xl font-medium">{item.title}</div>
                  <p className="mt-3 text-base leading-7 text-white/62">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm uppercase tracking-[0.22em] text-white/45">
              Outcomes
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              Defensible control where it matters most.
            </h2>

            <div className="mt-10 space-y-4">
              {outcomes.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 text-base leading-7 text-white/68"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-sm uppercase tracking-[0.22em] text-white/45">
            Industry application
          </div>
          <h2 className="mt-4 max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
            Applicable across any environment where execution must follow defined controls.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {industries.map((item) => (
              <div
                key={item}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-lg leading-8 text-white/72"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/5 p-8 md:p-10">
          <div className="max-w-3xl">
            <div className="text-sm uppercase tracking-[0.22em] text-white/45">
              Positioning
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              Operational control infrastructure for regulated execution.
            </h2>
            <p className="mt-6 text-base leading-8 text-white/62 md:text-lg">
              Nomaxion is built for organizations that need more than document storage,
              form workflows, or passive visibility. It provides a controlled operating
              layer where work transitions are governed by defined logic, required
              approvals, and persistent evidence of execution.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-8 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="text-sm uppercase tracking-[0.22em] text-white/45">
                Contact
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                Bring controlled execution into your operating environment.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/62 md:text-lg">
                For inquiries, pilot discussions, or strategic conversations, contact
                Nomaxion directly.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <a
                href="mailto:contact@nomaxion.com"
                className="rounded-2xl bg-white px-6 py-4 text-center text-sm font-medium text-black transition hover:opacity-90"
              >
                EMAIL
              </a>
              <a
                href="tel:+12508014100"
                className="rounded-2xl border border-white/20 px-6 py-4 text-center text-sm font-medium text-white transition hover:bg-white/5"
              >
                CALL
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-6 pb-12 md:px-10">
        <div className="mx-auto max-w-7xl pb-8">{appLinks}</div>
        <div className="mx-auto max-w-7xl border-t border-white/10 pt-6 text-xs leading-6 text-white/45">
          Disclaimer: Nomaxion provides an execution control and verification framework designed to support operational governance. It does not replace professional judgment, engineering oversight, regulatory compliance obligations, or site-specific decision-making. All users remain solely responsible for the accuracy, completeness, and timeliness of the information they provide, and for ensuring that all work is performed in accordance with applicable laws, standards, permits, and project requirements. Nomaxion does not guarantee the correctness of inputs, prevent all errors, or assume responsibility for field execution outcomes. Use of the platform constitutes acknowledgment that all final authority and liability remain with the responsible parties overseeing the work. Patent pending.
        </div>
      </footer>
    </div>
  );
}