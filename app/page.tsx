import Link from 'next/link'
import { AdSlot } from '@/components/ad-slot'

const LINKS = [
  { label: 'CLIPS', emoji: '🎥', href: 'https://iwantclips.com/store/780477/her_lipz_' },
  { label: 'FANSLY', emoji: '🔥', href: 'https://fansly.com/Her_Lipz' },
  { label: 'ONLYFANS', emoji: '✨', href: 'https://onlyfans.com/her_lipz' },
]

export default function Page() {
  return (
    <>
      <main className="page-shell" aria-label="Her Lipz links">
        <AdSlot scriptKey="f4e0e840842e1285e5fbcfbc725372c7" />

        <nav className="link-list" aria-label="Her Lipz links">
          {LINKS.map(({ label, emoji, href }) => (
            <a
              key={label}
              className="link-button"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{label}</span>
              <span className="emoji" aria-hidden="true">
                {emoji}
              </span>
            </a>
          ))}
        </nav>

        <AdSlot scriptKey="506c7f5488c9373b85d83842e240dea0" />
      </main>

      <footer className="footer">
        <Link href="/privacy">Privacy</Link>
      </footer>
    </>
  )
}
