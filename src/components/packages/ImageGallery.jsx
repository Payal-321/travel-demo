import { useState } from 'react'
import ImageWithFallback from '../common/ImageWithFallback.jsx'

export default function ImageGallery({ images, name }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = images[activeIndex]

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-background">
        <ImageWithFallback
          src={active.src}
          alt={active.alt || name}
          className="h-full w-full object-cover"
          loading="eager"
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-white">
          {activeIndex + 1} / {images.length}
        </span>
      </div>
      {images.length > 1 ? (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label={`${name} photo gallery`}>
          {images.map((image, index) => (
            <button
              key={image.src + index}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show photo ${index + 1}: ${image.alt || name}`}
              aria-pressed={index === activeIndex}
              className={`relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-colors sm:w-28 ${
                index === activeIndex ? 'border-primary' : 'border-transparent hover:border-aqua'
              }`}
            >
              <ImageWithFallback src={image.src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
