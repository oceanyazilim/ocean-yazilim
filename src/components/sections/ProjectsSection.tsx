import { ArrowRight } from 'lucide-react'
import type { Project } from '../../data/projects'
import { projects } from '../../data/projects'
import { BrowserMockup } from '../ui/BrowserMockup'
import { PhoneMockup } from '../ui/PhoneMockup'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

function ProjectVisual({ project }: { project: Project }) {
  if (project.frame === 'phone') {
    return (
      <div className="flex justify-center">
        <PhoneMockup
          accent={project.accent}
          className="w-48 transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03] sm:w-56"
          label={`${project.title} temsilî arayüz görseli`}
        />
      </div>
    )
  }
  return (
    <BrowserMockup
      variant={project.variant}
      accent={project.accent}
      url={`${project.id}.oceanyazilim.com`}
      label={`${project.title} temsilî arayüz görseli`}
      className="w-full transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.025]"
    />
  )
}

function ProjectRow({ project, flipped }: { project: Project; flipped: boolean }) {
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Görsel */}
      <Reveal className={`lg:col-span-7 ${flipped ? 'lg:order-2' : ''}`}>
        <a
          href="#iletisim"
          aria-label={`${project.title} — benzer bir proje için iletişime geçin`}
          data-cursor-label="Görüntüle"
          className="group block overflow-hidden rounded-2xl border border-line bg-paper-2 p-6 transition-colors duration-500 hover:border-ink/25 sm:p-10 lg:p-12"
        >
          <ProjectVisual project={project} />
        </a>
      </Reveal>

      {/* Bilgi */}
      <div className={`lg:col-span-5 ${flipped ? 'lg:order-1' : ''}`}>
        <Reveal delay={0.1}>
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold tabular-nums text-mute" aria-hidden="true">
              {project.index}
            </span>
            <span className="rounded-full border border-line px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-mute">
              Örnek Çalışma
            </span>
          </div>
          <p className="mt-5 text-sm font-medium text-mute">
            {project.category} · {project.year}
          </p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight text-ink xl:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-mute">{project.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="İlgili hizmetler">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-mute"
              >
                {tag}
              </li>
            ))}
          </ul>
          <a
            href="#iletisim"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
          >
            Projeyi İncele
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </div>
    </article>
  )
}

export function ProjectsSection() {
  return (
    <section
      id="projeler"
      aria-label="Seçili projeler"
      className="border-t border-line-soft bg-paper py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          label="Projeler"
          title="Seçili Projeler"
          description="Aşağıdaki çalışmalar, yaklaşımımızı göstermek için hazırlanmış örnek portföy konseptleridir; gerçek proje görselleriyle güncellenecektir."
        />
        <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-32">
          {projects.map((project, i) => (
            <ProjectRow key={project.id} project={project} flipped={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
