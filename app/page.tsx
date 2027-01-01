import Link from 'next/link'
import { AdSlot } from '@/components/ad-slot'

type LinkItem = {
  label: string
  emoji: string
  href: string
  sponsored?: boolean
}

const LINKS: LinkItem[] = [
  { label: 'CLIPS', emoji: '🎥', href: 'https://iwantclips.com/store/780477/her_lipz_' },
  { label: 'FANSLY', emoji: '🔥', href: 'https://fansly.com/Her_Lipz' },
  { label: 'ONLYFANS', emoji: '✨', href: 'https://onlyfans.com/her_lipz' },
  {
    label: 'SPONSORED',
    emoji: '✨',
    href: 'https://full-measure.org/4/e61f2a1ed83f58a86f9d4f8224cab619',
    sponsored: true,
  },
]

export default function Page() {
  return (
    <>
      <main className="page-shell" aria-label="Her Lipz links">
        <AdSlot scriptKey="f4e0e840842e1285e5fbcfbc725372c7" />

        <nav className="link-list" aria-label="Her Lipz links">
          {LINKS.map(({ label, emoji, href, sponsored }) => (
            <a
              key={label}
              className="link-button"
              href={href}
              target="_blank"
              rel={sponsored ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}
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
