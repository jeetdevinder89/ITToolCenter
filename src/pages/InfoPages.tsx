import '../App.css'
import { SiteFooter, SiteHeader } from '../components/SiteChrome'

type PageSection = {
  heading: string
  body: string[]
  bullets?: string[]
}

type PageContent = {
  eyebrow: string
  title: string
  lead: string
  sections: PageSection[]
}

const pageContent: Record<string, PageContent> = {
  'docs-preview': {
    eyebrow: 'Docs preview',
    title: 'Practical docs for every tool flow',
    lead: 'Follow a consistent workflow across all utilities so teams can onboard quickly and work with confidence.',
    sections: [
      {
        heading: 'Quick start',
        body: ['Open the workspace and choose your tool category.', 'Paste your input, run the transformation, and copy output in one pass.'],
        bullets: ['Choose tool', 'Add input', 'Run action', 'Copy result'],
      },
      {
        heading: 'Validation tips',
        body: ['Always review transformed output before deploying to production systems.', 'Use expert mode when handling large technical payloads.'],
      },
    ],
  },
  'api-plans': {
    eyebrow: 'API plans',
    title: 'Backend roadmap for deeper diagnostics',
    lead: 'The current app is local-first. Next releases add authenticated endpoints for infrastructure checks.',
    sections: [
      {
        heading: 'Phase 1',
        body: ['Launch DNS resolver and SSL certificate inspection endpoints.'],
        bullets: ['DNS lookup API', 'SSL certificate chain check', 'Response cache'],
      },
      {
        heading: 'Phase 2',
        body: ['Expand with WHOIS and HTTP header diagnostics tied to workspace history.'],
        bullets: ['WHOIS parsing', 'Header policy checks', 'Saved reports'],
      },
    ],
  },
  changelog: {
    eyebrow: 'Changelog',
    title: 'Recent platform updates',
    lead: 'Track what changed across design, workflows, and utility capabilities.',
    sections: [
      {
        heading: 'v1.3',
        body: ['Added command bar, quick switch overlay, keyboard shortcuts, and motion polish.'],
      },
      {
        heading: 'v1.2',
        body: ['Introduced premium multi-tone UI system and simple or expert mode switching.'],
      },
      {
        heading: 'v1.1',
        body: ['Released core utilities: JSON, Base64, UUID, Hash, JWT, Regex, Password tools.'],
      },
    ],
  },
  privacy: {
    eyebrow: 'Privacy',
    title: 'Local-first privacy approach',
    lead: 'Current live tools process data in-browser by default and avoid sending payloads externally.',
    sections: [
      {
        heading: 'Data handling',
        body: ['Input and output stay in local session memory unless you copy or export manually.', 'No account sign-in is required for current tool usage.'],
      },
      {
        heading: 'Future API tools',
        body: ['When backend tools are introduced, request scopes and transfer behavior will be visible before execution.'],
      },
    ],
  },
  terms: {
    eyebrow: 'Terms',
    title: 'Usage terms and responsibilities',
    lead: 'ITToolCenter is built for productivity, but output verification remains the user responsibility.',
    sections: [
      {
        heading: 'Service scope',
        body: ['The app is provided as-is for development and operational workflows.'],
      },
      {
        heading: 'Verification',
        body: ['Validate output before production rollout, audits, or regulated submissions.'],
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Support and partnership channels',
    lead: 'Reach the team for product support, integrations, and enterprise onboarding.',
    sections: [
      {
        heading: 'Support',
        body: ['Email support@ittoolcenter.dev for bug reports, usability feedback, and feature requests.'],
      },
      {
        heading: 'Enterprise',
        body: ['For implementation planning, include environment details and priority tools in your message.'],
      },
    ],
  },
}

type InfoPageProps = {
  pageKey: keyof typeof pageContent
}

export function InfoPage({ pageKey }: InfoPageProps) {
  const content = pageContent[pageKey]

  return (
    <main className="app-shell" data-tone="cyber">
      <SiteHeader homeToneLabel="ITToolCenter knowledge center" />

      <section className="hero-panel subpage-hero">
        <article className="info-card subpage-card">
          <p className="eyebrow">{content.eyebrow}</p>
          <h3>{content.title}</h3>
          <p>{content.lead}</p>
        </article>
      </section>

      <section className="info-section subpage-section">
        {content.sections.map((section) => (
          <article key={section.heading} className="info-card">
            <h3>{section.heading}</h3>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets ? (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </section>

      <SiteFooter />
    </main>
  )
}
