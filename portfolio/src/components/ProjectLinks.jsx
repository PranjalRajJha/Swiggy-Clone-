import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'

export default function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name} live demo`}
          className="text-link"
        >
          Live demo
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name} source code on GitHub`}
          className="text-link"
        >
          <FaGithub size={15} aria-hidden="true" />
          Code
        </a>
      )}
    </div>
  )
}
