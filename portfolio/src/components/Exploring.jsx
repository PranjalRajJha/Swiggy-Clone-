import { exploring } from '../data/portfolio.js'
import Section from './Section.jsx'

export default function Exploring() {
  return (
    <Section
      id="exploring"
      title="Currently exploring"
      intro="Questions my own projects have left me with."
      split
    >
      <ul className="divide-y divide-line border-y border-line">
        {exploring.map((item) => (
          <li key={item.question} className="py-7">
            <p className="text-sm text-faint">{item.topic}</p>
            <h3 className="mt-1.5 text-lg font-medium tracking-tight sm:text-xl">{item.question}</h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
