import { Download } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { profile } from '../data/portfolio.js'

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="scroll-mt-16 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_22rem] lg:items-end lg:gap-20">
        <div>
          <h1 className="text-5xl font-semibold tracking-tighter sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 text-lg text-accent sm:text-xl">{profile.role}</p>
          <p className="mt-5 max-w-xl leading-relaxed text-muted sm:text-lg sm:leading-relaxed">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.resume} download className="btn btn-primary">
              <Download size={16} aria-hidden="true" />
              Download resume
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn">
              <FaGithub size={16} aria-hidden="true" />
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn">
              <FaLinkedin size={16} aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>

        <dl className="divide-y divide-line border-y border-line text-sm">
          {profile.facts.map((fact) => (
            <div key={fact.label} className="grid grid-cols-[7rem_1fr] gap-4 py-3.5">
              <dt className="text-faint">{fact.label}</dt>
              <dd>
                {fact.href ? (
                  <a href={fact.href} className="text-link">
                    {fact.value}
                  </a>
                ) : (
                  fact.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
