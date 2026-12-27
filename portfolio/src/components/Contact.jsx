import { useState } from 'react'
import { Check, Copy, Download } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { contact, profile } from '../data/portfolio.js'
import Section from './Section.jsx'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard access can be blocked. The address is still visible and clickable.
    }
  }

  return (
    <Section id="contact" title={contact.title} intro={contact.intro}>
      <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {contact.reasons.map((reason) => (
          <li key={reason.title} className="border-t border-line pt-5">
            <h3 className="font-medium">{reason.title}</h3>
            <p className="mt-1.5 max-w-lg leading-relaxed text-muted">{reason.text}</p>
          </li>
        ))}
      </ul>

      <div className="card mt-14 flex flex-col gap-8 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between lg:p-10">
        <div className="min-w-0">
          <h3 className="text-muted">The best way to reach me is email</h3>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="break-all text-xl font-semibold tracking-tight transition-colors hover:text-accent sm:text-3xl"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 rounded-md border border-line-strong px-2.5 py-1.5 text-sm text-muted transition-colors hover:border-faint hover:text-ink"
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn">
            <FaGithub size={16} aria-hidden="true" />
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn">
            <FaLinkedin size={16} aria-hidden="true" />
            LinkedIn
          </a>
          <a href={profile.resume} download className="btn">
            <Download size={16} aria-hidden="true" />
            Resume
          </a>
        </div>
      </div>
    </Section>
  )
}
