import WorkGrid from '@/components/WorkGrid'
import { PROJECTS } from '@/data/projects'
import Link from 'next/link'
import './index.css'

export const metadata = {
  title: 'All work',
  description: `Explore ${PROJECTS.length} projects by Felix Ayeni, from software and botanical research to objects and writing.`,
  alternates: { canonical: '/work' },
}

export default function WorkPage() {
  return <section className="archive">
    <header>
      <h1>All work<sup>{PROJECTS.length}</sup></h1>
      <Link href="/gallery/jibewa">View gallery →</Link>
    </header>
    <WorkGrid />
  </section>
}
