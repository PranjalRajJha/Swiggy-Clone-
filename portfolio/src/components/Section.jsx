// Shared wrapper so every section has the same width, spacing and heading style.
// With "split", the heading sits in a left column on large screens.
export default function Section({ id, title, intro, split = false, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 sm:py-24">
      <div
        className={`mx-auto max-w-6xl px-5 sm:px-8 ${split ? 'lg:grid lg:grid-cols-[17rem_1fr] lg:gap-12' : ''}`}
      >
        <div>
          <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          {intro && <p className="mt-3 max-w-2xl leading-relaxed text-muted">{intro}</p>}
        </div>
        <div className={split ? 'mt-10 lg:mt-1' : 'mt-10 sm:mt-12'}>{children}</div>
      </div>
    </section>
  )
}
