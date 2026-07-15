import { AnimatedText } from './AnimatedText'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  label: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

/** Bölüm başlığı: küçük etiket + büyük başlık + isteğe bağlı açıklama. */
export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <div className={`${centered ? 'text-center' : ''} ${className ?? ''}`}>
      <Reveal>
        <p
          className={`label-upper flex items-center gap-3 text-mute ${
            centered ? 'justify-center' : ''
          }`}
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          {label}
        </p>
      </Reveal>
      <AnimatedText
        as="h2"
        text={title}
        className={`text-title mt-5 text-ink ${centered ? 'mx-auto max-w-3xl' : 'max-w-3xl'}`}
        delay={0.05}
      />
      {description ? (
        <Reveal delay={0.15}>
          <p
            className={`mt-6 max-w-xl text-base leading-relaxed text-mute lg:text-lg ${
              centered ? 'mx-auto' : ''
            }`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}
