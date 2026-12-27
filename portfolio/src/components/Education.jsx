import { education } from '../data/portfolio.js'
import Section from './Section.jsx'

export default function Education() {
  return (
    <Section id="education" title="Education" split>
      <h3 className="text-lg font-medium tracking-tight sm:text-xl">{education.university}</h3>
      <p className="mt-1.5 text-muted">{education.degree}</p>
      <p className="mt-4 flex flex-wrap gap-x-8 gap-y-1 text-[0.9375rem]">
        <span>{education.graduation}</span>
        {education.cgpa && <span>{education.cgpa}</span>}
      </p>
      <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
        Coursework: {education.coursework.join(', ')}.
      </p>

      <h3 className="mt-12 font-medium">Certificates</h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {education.certificates.map((certificate) => (
          <li
            key={certificate.name}
            className="grid gap-1 py-4 text-[0.9375rem] sm:grid-cols-[1fr_11rem_5rem] sm:items-baseline sm:gap-6"
          >
            <a
              href={certificate.href}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {certificate.name}
            </a>
            <span className="text-sm text-muted">{certificate.issuer}</span>
            <span className="text-sm text-faint sm:text-right">{certificate.date}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
