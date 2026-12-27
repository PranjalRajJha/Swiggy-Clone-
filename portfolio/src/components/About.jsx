import { Code, Dumbbell } from 'lucide-react'
import { FaChessPawn } from 'react-icons/fa6'
import { about } from '../data/portfolio.js'
import ChessPuzzle from './ChessPuzzle.jsx'
import Section from './Section.jsx'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
        <div>
          <h3 className="flex items-center gap-2.5 font-medium">
            <Code size={18} className="text-accent" aria-hidden="true" />
            Developer
          </h3>
          <div className="mt-4 space-y-4 leading-relaxed text-muted">
            {about.developer.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div>
          <h3 className="flex items-center gap-2.5 font-medium">
            <Dumbbell size={18} className="text-accent" aria-hidden="true" />
            Gym
          </h3>
          <p className="mt-4 leading-relaxed text-muted">{about.gym}</p>
        </div>
      </div>

      <ChessPuzzle>
        <h3 className="flex items-center gap-2.5 font-medium">
          <FaChessPawn className="text-accent" aria-hidden="true" />
          Chess
        </h3>
        <p className="mt-4 max-w-lg leading-relaxed text-muted">{about.chess}</p>
      </ChessPuzzle>
    </Section>
  )
}
