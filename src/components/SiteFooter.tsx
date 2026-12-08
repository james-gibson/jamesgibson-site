import { Link } from 'react-router-dom'
import { PAGES, SECTIONS } from '../lib/content'

const base = import.meta.env.BASE_URL

export function SiteFooter() {
  return (
    <footer className="site-footer mt-20 border-t border-line/80 bg-surface/40">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-sm font-semibold text-cream">
            james<span className="text-pulse">.</span>gibson
          </p>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
            Systems and platform architect in Denver. Verifiable systems, developer leverage and
            technical leadership.
          </p>
          <p className="mt-4 font-mono text-xs text-muted">
            {PAGES.length} pages · {SECTIONS.length} sections · static build · no trackers
          </p>
        </div>

        {SECTIONS.slice(0, 2).map((section) => (
          <div key={section.id}>
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
              {section.label}
            </p>
            <ul className="mt-3 space-y-2">
              {PAGES.filter((page) => page.section === section.id)
                .slice(0, 5)
                .map((page) => (
                  <li key={page.path}>
                    <Link
                      to={`/${page.section}/${page.slug}`}
                      className="text-sm text-muted transition-colors hover:text-cream"
                    >
                      {page.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 border-t border-line-soft px-5 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          AGPL-3.0 · static build · no trackers · motion by{' '}
          <a
            href="https://fancy-ui.rama.app"
            target="_blank"
            rel="noreferrer noopener"
            className="text-muted underline decoration-line underline-offset-4 hover:text-cream"
          >
            fancy-ui
          </a>
          .
        </p>
        <p className="font-mono">
          <a
            href="https://github.com/james-gibson/jamesgibson-site"
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-cream"
          >
            source
          </a>{' '}
          ·{' '}
          <a
            href="https://james-gibson.github.io/le.plot/"
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-cream"
          >
            plot
          </a>{' '}
          ·{' '}
          <a href={`${base}llms.txt`} className="hover:text-cream">
            llms.txt
          </a>{' '}
          ·{' '}
          <Link to="/contact/details" className="hover:text-cream">
            contact
          </Link>
        </p>
      </div>
    </footer>
  )
}
