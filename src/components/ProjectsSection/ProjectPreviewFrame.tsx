import type { ProjectPreviewPresentation } from './projectsData'

/** Showcase assets are composed 16:10 shots that already include the browser and phone. */
const SHOWCASE_ASPECT = 16 / 10
const SHOWCASE_WIDTH = 1600
const SHOWCASE_HEIGHT = 1000

/**
 * Card width matches ProjectSlide:
 * mobile px-6, md px-10, then a 1.35/2 column inside max-w 1240 with lg/xl gaps.
 */
const SHOWCASE_SIZES =
  '(min-width: 1368px) 794px, (min-width: 1280px) calc((100vw - 12rem) * 0.675), (min-width: 1024px) calc((100vw - 11rem) * 0.675), (min-width: 768px) calc(100vw - 5rem), calc(100vw - 3rem)'

function showcaseSrcSet(imageSrc: string) {
  const base = imageSrc.replace(/\.webp$/, '')
  return `${base}-640.webp 640w, ${base}-960.webp 960w, ${base}-1280.webp 1280w, ${imageSrc} ${SHOWCASE_WIDTH}w`
}

interface ProjectPreviewFrameProps {
  imageSrc: string
  title: string
  alt?: string
  presentation: ProjectPreviewPresentation
  /** First card is the LCP image, so it should not wait on lazy loading. */
  priority?: boolean
}

export function ProjectPreviewFrame({
  imageSrc,
  title,
  alt,
  presentation,
  priority = false,
}: ProjectPreviewFrameProps) {
  const { fit, position = 'center', aspectRatio = SHOWCASE_ASPECT } = presentation

  return (
    <div className="relative w-full" style={{ aspectRatio: String(aspectRatio) }}>
      <img
        src={imageSrc}
        srcSet={showcaseSrcSet(imageSrc)}
        sizes={SHOWCASE_SIZES}
        width={SHOWCASE_WIDTH}
        height={SHOWCASE_HEIGHT}
        alt={alt ?? `תצוגה מקדימה של ${title}`}
        className={`block h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        style={{ objectPosition: position }}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </div>
  )
}
