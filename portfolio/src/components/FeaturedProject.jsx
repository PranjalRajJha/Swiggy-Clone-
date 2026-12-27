import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import TechList from './TechList.jsx'

export default function FeaturedProject({ project }) {
  const [shot, setShot] = useState(project.screenshots[0])

  return (
    <article id={project.id} className="card overflow-hidden">
      <div className="grid lg:grid-cols-[1fr_1.35fr]">
        <div className="flex flex-col p-6 sm:p-8 lg:p-10">
          <p className="text-sm text-faint">{project.period}</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{project.name}</h3>
          <p className="mt-2 text-accent">{project.tagline}</p>

          <p className="mt-6 leading-relaxed text-muted">{project.problem}</p>
          <p className="mt-4 leading-relaxed text-muted">{project.solution}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary">
              Open live demo
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href={project.github} target="_blank" rel="noreferrer" className="btn">
              <FaGithub size={16} aria-hidden="true" />
              View code
            </a>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-faint">{project.liveNote}</p>
        </div>

        <div className="flex flex-col border-t border-line bg-page p-4 sm:p-6 lg:border-l lg:border-t-0">
          <img
            src={shot.src}
            alt={shot.alt}
            width="1200"
            height="900"
            className="w-full rounded-md border border-line"
          />
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a screenshot">
            {project.screenshots.map((option) => (
              <button
                key={option.label}
                type="button"
                aria-pressed={shot.label === option.label}
                onClick={() => setShot(option)}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                  shot.label === option.label ? 'bg-raised text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul className="grid gap-x-10 gap-y-7 border-t border-line p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-3 lg:p-10">
        {project.features.map((feature) => (
          <li key={feature.title}>
            <h4 className="font-medium">{feature.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{feature.text}</p>
          </li>
        ))}
      </ul>

      <div className="border-t border-line p-6 sm:p-8 lg:p-10">
        <h4 className="font-medium">{project.flowTitle}</h4>
        <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {project.flow.map((item, index) => (
            <li key={item.step} className="border-l border-line-strong pl-4 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-4">
              <p className="text-sm font-medium">
                <span className="mr-2 text-accent">{index + 1}</span>
                {item.step}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="border-t border-line px-6 py-5 sm:px-8 lg:px-10">
        <TechList items={project.stack} />
      </div>
    </article>
  )
}
