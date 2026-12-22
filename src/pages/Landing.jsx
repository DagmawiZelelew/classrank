import { Trophy, Timer, ShieldCheck, FileCheck2 } from 'lucide-react'
import SampleBoard from '../components/SampleBoard'

const steps = [
  [Timer, 'Join and sit the exam', 'Enter your organizer’s competition code and answer within the time limit.'],
  [ShieldCheck, 'Graded on the server', 'The design keeps answer keys out of your browser until results are released.'],
  [FileCheck2, 'Published for everyone', 'The organizer finalizes results, ranked by score and then completion time.'],
]

export default function Landing() {
  return (
    <>
      <div className="bg-navy text-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between p-6">
          <span className="font-display flex items-center gap-2 text-xl font-extrabold">
            <Trophy className="text-gold" aria-hidden /> ClassRank
          </span>
          <a href="#how" className="font-semibold hover:text-gold">How it works</a>
        </nav>
        <header className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-10 pb-20 lg:grid-cols-2">
          <div>
            <h1 className="text-5xl leading-none font-extrabold sm:text-7xl">Earn your place on the board.</h1>
            <p className="mt-6 max-w-md text-xl text-white/80">
              Timed university competitions with clear ranking rules and a record of what you achieve.
            </p>
            <a href="#how" className="mt-8 inline-block rounded-lg bg-gold px-6 py-3 font-semibold text-navy">
              See how competitions work
            </a>
            <p className="mt-4 text-sm text-white/60">In development. Accounts are not open yet.</p>
          </div>
          <SampleBoard />
        </header>
      </div>
      <main id="how" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-4xl font-extrabold">From join code to result</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {steps.map(([Icon, title, text]) => (
            <li key={title} className="border-t-4 border-violet pt-5">
              <Icon className="text-violet" aria-hidden />
              <h3 className="mt-3 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-slate">{text}</p>
            </li>
          ))}
        </ol>
      </main>
      <footer className="bg-violet px-6 py-10 text-center text-white">
        Planned: blockchain checks that published results haven’t changed. They can’t prove an exam was fair.
      </footer>
    </>
  )
}
