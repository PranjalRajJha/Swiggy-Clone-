export default function TechList({ items }) {
  return (
    <ul aria-label="Built with" className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded border border-line px-2 py-1 text-xs text-muted">
          {item}
        </li>
      ))}
    </ul>
  )
}
