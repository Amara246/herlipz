import Link from 'next/link'
import Image from 'next/image'
import { AdSlot } from '@/components/ad-slot'

type LinkItem = {
  label: string
  href: string
  sponsored?: boolean
}

const LINKS: LinkItem[] = [
  {
    label: 'SPONSORED',
    href: 'https://full-measure.org',
    sponsored: true,
  },
  { label: 'CLIPS', href: 'https://iwantclips.com/store/780477/her_lipz_' },
  { label: 'FANSLY 🔥', href: 'https://fansly.com/Her_Lipz' },
  { label: 'ONLYFANS', href: 'https://onlyfans.com/her_lipz' },
]

export default function Page() {
  return (
    <>
      <main className="page-shell" aria-label="Her Lipz links">
        <header className="profile-header">
          <div className="avatar-ring">
            <Image
              className="avatar"
              src="/IMG_0541.jpeg"
              alt="Her Lipz"
              width={220}
              height={220}
              priority
            />
          </div>
          <h1 className="profile-name">@herlipz</h1>
        </header>

        <nav className="link-list" aria-label="Her Lipz links">
          {LINKS.map(({ label, href, sponsored }) => (
            <a
              key={label}
              className={`link-button${sponsored ? ' sponsored-button' : ''}`}
              href={href}
              target="_blank"
              rel={sponsored ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}
            >
              {label}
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
