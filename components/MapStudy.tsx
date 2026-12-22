'use client'
import { useState } from 'react'

const files = [
  ['app', 50, 47, 'The entry point brings the reader and the report together.'],
  ['reader', 26, 25, 'Reads the project files on this machine.'],
  ['imports', 20, 67, 'Traces the files that refer to one another.'],
  ['checks', 75, 20, 'Tests the source against a set of rules.'],
  ['report', 80, 62, 'Collects the findings with their evidence.'],
  ['map', 53, 81, 'Draws a connection for each import.'],
] as const
const edges = [[0,1],[0,3],[0,4],[1,2],[2,5],[3,4],[4,5]]

export default function MapStudy() {
  const [chosen, pick] = useState(0)
  return <div className="graph">
    <div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {edges.map(([a,b]) => <line key={a+'-'+b} x1={files[a][1]} y1={files[a][2]} x2={files[b][1]} y2={files[b][2]}
          stroke={a===chosen || b===chosen ? '#96fccc' : '#647180'} vectorEffect="non-scaling-stroke" strokeWidth="2" />)}
      </svg>
      {files.map(([name,x,y],i) => <button key={name} aria-pressed={i===chosen}
        style={{left:x+'%',top:y+'%'}} onClick={()=>pick(i)}>{name}.ts</button>)}
    </div>
    <p aria-live="polite">{files[chosen][3]}</p>
  </div>
}
