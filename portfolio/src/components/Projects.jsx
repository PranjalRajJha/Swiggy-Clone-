import { demoNote, featuredProject, projects } from '../data/portfolio.js'
import FeaturedProject from './FeaturedProject.jsx'
import ProjectCard from './ProjectCard.jsx'
import ProjectRow from './ProjectRow.jsx'
import Section from './Section.jsx'

export default function Projects() {
  const cards = projects.filter((project) => project.size !== 'small')
  const smallProjects = projects.filter((project) => project.size === 'small')

  return (
    <Section
      id="projects"
      title="Projects"
      intro="CodeDojo is the one I've put the most into, so it comes first. The rest cover machine learning, LLMs and computer science theory."
    >
      <FeaturedProject project={featuredProject} />

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {cards.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
      {demoNote && <p className="mt-4 text-xs leading-relaxed text-faint">{demoNote}</p>}

      <ul className="mt-12 divide-y divide-line border-y border-line">
        {smallProjects.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </ul>
    </Section>
  )
}
