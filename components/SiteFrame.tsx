import type { ReactNode } from 'react'
import { COUNTS } from '@/data/projects'
import Footer from './Footer'
import Nav from './Nav'

/** The bar, the page and the footer: everything that is not the dial. */
export default function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav builds={COUNTS.builds} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
