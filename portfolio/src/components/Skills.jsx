import { skills } from '../data/portfolio.js'
import Section from './Section.jsx'

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      intro="The languages, tools and subjects I've used in projects or studied in my degree."
      split
    >
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((group) => (
          <div key={group.category} className="grid gap-3 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="text-sm leading-6 text-faint">{group.category}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {group.items.map(({ name, icon: Icon }) => (
                  <li key={name} className="flex items-center gap-2 text-[0.9375rem]">
                    <Icon size={17} className="shrink-0 text-muted" aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
