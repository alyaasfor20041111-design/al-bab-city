import { IconExternalLink } from '@tabler/icons-react'
import { sources } from '../../data/sources'
import SectionHeading from '../ui/SectionHeading'
import Reveal from './Reveal'

function Sources() {
  return (
    <section id="sources" className="scroll-mt-40 bg-alt py-24">
      <div className="wrap max-w-5xl">
        <SectionHeading eyebrow="المصادر" title="من وين جبنا المعلومات" text="كل معلومة بهالصفحة إلها مصدر. والمعلومات اللي المصادر مختلفة عليها، متل المساحة والارتفاع، ما حطيناها." />
        <ol className="mt-12 grid gap-4 md:grid-cols-2">
          {sources.map((s, i) => (
            <Reveal as="li" key={s.title + s.by} delay={i * 70} className="flex gap-4 border border-line bg-bg p-5">
              <span className="grid size-9 shrink-0 place-items-center border border-wheat-400 text-sm font-bold text-wheat-600 dark:text-wheat-400">{i + 1}</span>
              <div className="min-w-0">
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-bold text-head hover:underline">
                    {s.title}
                    <IconExternalLink size={15} />
                  </a>
                ) : (
                  <p className="font-bold text-head">{s.title}</p>
                )}
                <p className="text-sm text-eye">{s.by}</p>
                <p className="mt-1 text-sm text-mut">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Sources
