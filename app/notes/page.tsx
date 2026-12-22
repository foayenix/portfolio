import Link from 'next/link'
import '../exhibitions.css'

export const metadata = {
  title: 'Notes · My father’s medicine book',
  description: 'What a handwritten page can tell us, and what I still want to ask my father.',
  alternates: { canonical: '/notes' },
}

export default function Notes() {
  return <article className="journal">
    <div className="mast">Felix Ayeni</div>
    <header>
      <div role="img" className="notebook" aria-label="Illustration of a leaf on a fictional handwritten page" />
      <div>
        <p>Sanko &nbsp; / &nbsp; Field notes</p>
        <h1>My father’s<br/>medicine<br/>book.</h1>
        <a className="story-link" href="#story">Read the story ↓</a>
      </div>
    </header>
    <section id="story">
      <p>I have a scan of my father’s medicine book. I can open a page, zoom in on his handwriting and keep a copy somewhere safe. There’s one thing I still can’t do with it. I can’t ask the page a question.</p>
      <p>Take a plant name. I want to know which plant my father means. What would he look for if two plants had the same local name? What would he point out if we were standing beside one?</p>
      <p>Those are questions I want to take back to him. My plan for <Link href="/work/from-manuscript-to-practice">From Manuscript to Practice</Link> is to read the book alongside a series of conversations. I want to keep the words on the page, his explanation today and my own interpretation separate. If they differ, I want to be able to see that difference.</p>
      <h2>Who gets the last word?</h2>
      <p>That question follows me into the software. When a computer proposes a reading of a difficult word, it should be easy for the person who wrote it to say, “That’s not what I meant.” And they should get to decide whether anyone else sees it.</p>
      <p>That’s the part of <Link href="/work/sanko">Sanko</Link> I keep returning to. Even with a perfect scan, I’d still want to pull up a chair and listen.</p>
      <small>The illustration is imagined. My father’s pages are private.</small>
    </section>
    <nav aria-label="Related projects">
      <Link href="/work/sanko-field">Sanko Field →</Link>
      <Link href="/work/sanko-atlas">Plant Atlas →</Link>
      <Link href="/work/sanko-importer">Manuscript Importer →</Link>
    </nav>
  </article>
}
