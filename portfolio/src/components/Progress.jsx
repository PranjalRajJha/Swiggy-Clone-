import { ArrowUpRight } from 'lucide-react'
import { progress } from '../data/portfolio.js'
import Section from './Section.jsx'

function List({ title, items }) {
  return (
    <div>
      <h4 className="text-sm text-faint">{title}</h4>
      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[0.9375rem] leading-relaxed marker:text-faint">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default function Progress() {
  const { timeline, dsa, tracks, learning, updated } = progress

  return (
    <Section
      id="progress"
      title="My progress"
      intro={`How the last few months went, and what I'm working on next. Last updated in ${updated}.`}
    >
      <ol className="grid lg:grid-cols-5">
        {timeline.map((item) => (
          <li
            key={item.date}
            className="relative border-l border-line-strong pb-8 pl-6 last:pb-0 lg:border-l-0 lg:pb-0 lg:border-t lg:pl-0 lg:pr-6 lg:pt-6"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-1.5 size-[9px] rounded-full bg-accent lg:-top-[5px] lg:left-0"
            />
            <p className="text-sm text-faint">{item.date}</p>
            <h3 className="mt-1 font-medium">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        <article className="card flex flex-col gap-6 p-6 sm:p-7">
          <h3 className="font-medium">DSA</h3>
          <div>
            <p className="text-5xl font-semibold tracking-tight">{dsa.solved}</p>
            <p className="mt-2 text-[0.9375rem]">LeetCode problems solved in C++</p>
            <p className="mt-1 text-sm text-muted">{dsa.breakdown}</p>
          </div>
          <List title="Working on" items={dsa.next} />
          <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2">
            <a href={dsa.leetcode} target="_blank" rel="noreferrer" className="text-link">
              LeetCode
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={dsa.repo} target="_blank" rel="noreferrer" className="text-link">
              Solutions
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </article>

        {tracks.map((track) => (
          <article key={track.title} className="card flex flex-col gap-6 p-6 sm:p-7">
            <h3 className="font-medium">{track.title}</h3>
            <List title="So far" items={track.done} />
            <List title="Working on" items={track.next} />
          </article>
        ))}
      </div>

      <div className="card mt-6 p-6 sm:p-7">
        <h3 className="font-medium">Currently learning</h3>
        <ul className="mt-3 grid gap-x-8 gap-y-2 text-[0.9375rem] text-muted sm:grid-cols-2 lg:grid-cols-4">
          {learning.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
