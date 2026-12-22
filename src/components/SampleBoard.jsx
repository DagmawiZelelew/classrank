import { Medal } from 'lucide-react'
import { rankResults } from '../lib/ranking'

const sample = [
  { name: 'Student C', dept: 'Electrical Eng.', score: 88, seconds: 1710 },
  { name: 'Student A', dept: 'Software Eng.', score: 94, seconds: 1902 },
  { name: 'Student B', dept: 'Computer Science', score: 94, seconds: 2040 },
]
const time = (s) => `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`

export default function SampleBoard() {
  return (
    <figure className="rounded-2xl bg-white p-5 text-navy shadow-2xl">
      <figcaption className="mb-3 font-semibold">Example leaderboard</figcaption>
      <ol>
        {rankResults(sample).map((r) => (
          <li key={r.name} className="flex items-center gap-4 border-t border-navy/10 py-4">
            <span className="font-display w-6 text-2xl font-extrabold">{r.rank}</span>
            <div className="flex-1">
              <p className="font-semibold">{r.name}</p>
              <p className="text-sm text-slate">{r.dept}</p>
            </div>
            <div className="text-right tabular-nums">
              <p className="font-semibold">{r.score} / 100</p>
              <p className="text-sm text-slate">{time(r.seconds)}</p>
            </div>
            <Medal aria-hidden className={r.rank === 1 ? 'text-gold' : 'text-slate/50'} />
          </li>
        ))}
      </ol>
      <p className="border-t border-navy/10 pt-3 text-sm text-slate">
        A and B tie on score. A finished sooner, so A ranks higher.
      </p>
    </figure>
  )
}
