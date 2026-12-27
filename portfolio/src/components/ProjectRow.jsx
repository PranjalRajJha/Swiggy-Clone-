import ProjectLinks from './ProjectLinks.jsx'
import TechList from './TechList.jsx'

export default function ProjectRow({ project }) {
  return (
    <li className="grid gap-5 py-7 sm:grid-cols-[10rem_1fr] sm:gap-8">
      {project.image ? (
        <img
          src={project.image.src}
          alt={project.image.alt}
          width="1200"
          height="900"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-md border border-line object-cover brightness-90"
        />
      ) : (
        <div className="hidden aspect-[4/3] items-center justify-center rounded-md border border-dashed border-line-strong text-xs text-faint sm:flex">
          No preview yet
        </div>
      )}

      <div>
        <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-medium">
          {project.name}
          {project.status && <span className="text-sm font-normal text-faint">{project.status}</span>}
        </h3>
        <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">{project.solution}</p>
        {project.stack.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4">
            <TechList items={project.stack} />
            <ProjectLinks project={project} />
          </div>
        )}
      </div>
    </li>
  )
}
