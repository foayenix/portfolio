import Link from 'next/link'
import { notFound } from 'next/navigation'
import { exhibits } from '@/data/exhibits'
import { getProject } from '@/data/projects'
import MapStudy from '@/components/MapStudy'
import '../../exhibitions.css'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = () => exhibits.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return { title: getProject(slug)?.name + ' · Gallery', alternates: { canonical: '/gallery/' + slug } }
}

export default async function Exhibit({ params }: Props) {
  const { slug } = await params
  const i = exhibits.findIndex(e => e.slug === slug)
  const project = getProject(slug)
  if (!project || i < 0) notFound()
  const { label, treatment, alt } = exhibits[i]
  const page = (offset: number) => '/gallery/' + exhibits[(i + offset + exhibits.length) % exhibits.length].slug
  return (
    <article className={`exhibition show-${slug}`}>
      {slug === 'proper' ? <MapStudy /> : (
        <div className="display-case">
          <div role="img" aria-label={alt} className="still" />
        </div>
      )}
      <div className="plaque">
        <div><h1>{project.name}</h1><p>{label} &nbsp; / &nbsp; {treatment}</p></div>
        <nav aria-label="Gallery">
          <Link href={page(-1)} aria-label="Previous exhibit">←</Link>
          <span>{i + 1} / {exhibits.length}</span>
          <Link href={page(1)} aria-label="Next exhibit">→</Link>
        </nav>
        <Link className="story-link" href={'/work/' + slug}>Explore project <span className="upRight" aria-hidden>→</span></Link>
      </div>
    </article>
  )
}
