'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ALL_TAGS, ORIGIN, ORIGIN_ORDER, PROJECTS, STATUS, VENTURE_STATE } from '@/data/projects'

function fold(input: string) {
  return input.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}

export default function WorkGrid() {
  const [term, search] = useState('')
  const [origin, chooseOrigin] = useState('')
  const [tag, chooseTag] = useState('')
  const [stage, chooseStage] = useState('')
  const words = fold(term).trim().split(/\s+/)
  const visible = PROJECTS.filter(p => {
    if (origin && p.origin !== origin || tag && !p.tags.includes(tag) || stage && p.status !== stage) return false
    const line = fold([p.slug, p.name, p.oneLiner, p.slug === 'sanko-growth' ? 'Sanko Progress Watch' : '', ...p.stack, ...p.tags].join(' '))
    return words.every(w => line.includes(w))
  })

  return <>
    <div className="toolbar" role="search" aria-label="Find projects">
      <input type="search" aria-label="Search projects" placeholder="Search by name, subject or tool" value={term} onChange={e=>search(e.target.value)} />
      <select aria-label="Project type" value={tag} onChange={e=>chooseTag(e.target.value)}>
        <option value="">All subjects</option>
        {ALL_TAGS.map(t=><option key={t}>{t}</option>)}
      </select>
      <select aria-label="Project origin" value={origin} onChange={e=>chooseOrigin(e.target.value)}>
        <option value="">All origins</option>
        {ORIGIN_ORDER.map(o=><option key={o} value={o}>{ORIGIN[o].label}</option>)}
      </select>
      <select aria-label="Project stage" value={stage} onChange={e=>chooseStage(e.target.value)}>
        <option value="">All stages</option>
        {Object.entries(STATUS).map(([s,v])=><option key={s} value={s}>{v.label}</option>)}
      </select>
    </div>
    <div className="results">
      <span aria-live="polite">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</span>
      {(term || origin || tag || stage) && <button onClick={()=>{search('');chooseTag('');chooseOrigin('');chooseStage('')}}>Clear filters</button>}
    </div>
    {!visible.length && <p>No projects match. Try another word or clear the filters.</p>}
    {visible.map(p=><Link className="entry" key={p.slug} href={'/work/'+p.slug}>
      <div><h2>{p.name}</h2><small>{p.year} · {ORIGIN[p.origin].short}{p.venture && ' · '+ VENTURE_STATE[p.venture.state]}</small></div>
      <p>{p.oneLiner}</p>
      <span>{STATUS[p.status].label}</span>
      <b aria-hidden>→</b>
    </Link>)}
  </>
}
