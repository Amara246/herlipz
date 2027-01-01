import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy | Her Lipz',
}

export default function PrivacyPage() {
  return (
    <main className="page-shell">
      <h1 className="privacy-title">Privacy Policy</h1>
      <p className="privacy-copy">
        This website links to third-party services and may display third-party advertisements if
        advertising is enabled. Advertising providers may use cookies or similar technologies
        according to their own policies. External websites operate independently and have their own
        privacy practices.
      </p>
      <p className="privacy-copy">
        Before enabling ads, review and update this policy to accurately describe the ad provider,
        cookies, analytics, and any data collection used by this site. This starter text is not
        legal advice.
      </p>
      <Link className="link-button privacy-back" href="/">
        BACK TO LINKS
      </Link>
    </main>
  )
}
