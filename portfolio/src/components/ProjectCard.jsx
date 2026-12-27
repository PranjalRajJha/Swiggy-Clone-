import ProjectLinks from './ProjectLinks.jsx'
import TechList from './TechList.jsx'

export default function ProjectCard({ project }) {
  const wide = project.size === 'wide'

  return (
    <article
      className={`card flex flex-col overflow-hidden transition-colors hover:border-line-strong ${
        wide ? 'md:col-span-2 lg:grid lg:grid-cols-[1fr_1.1fr]' : ''
      }`}
    >
      {project.image ? (
        <div
          className={`border-b border-line bg-page ${
            wide ? 'lg:order-last lg:flex lg:items-center lg:border-b-0 lg:border-l lg:p-6' : ''
          }`}
        >
          <img
            src={project.image.src}
            alt={project.image.alt}
            width="1200"
            height="900"
            loading="lazy"
            className={`aspect-[16/10] w-full object-cover object-top brightness-90 ${
              wide ? 'lg:aspect-auto lg:rounded-md lg:border lg:border-line' : ''
            }`}
          />
        </div>
      ) : (
        <div className="flex aspect-[16/10] items-center justify-center border-b border-line text-sm text-faint">
          Preview coming soon
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-sm text-faint">
          {project.period}
          {project.team && <span className="text-accent"> · {project.team}</span>}
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-1 text-muted">{project.tagline}</p>

        <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">
          {project.problem} {project.solution}
        </p>

        <ul className="mb-7 mt-5 list-disc space-y-2 pl-4 text-[0.9375rem] leading-relaxed marker:text-faint">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <div className="mt-auto space-y-5">
          <TechList items={project.stack} />
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}
