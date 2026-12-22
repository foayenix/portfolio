import SiteFrame from '@/components/SiteFrame'

// Every page but the homepage. The homepage is the dial, full screen, and
// carries its own way in to the rest.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteFrame>{children}</SiteFrame>
}
