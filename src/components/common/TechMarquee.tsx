
import { useEffect, useRef } from 'react'
import type { PointerEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './TechMarquee.css'

gsap.registerPlugin(ScrollTrigger)


const techImages = [
  { name: 'AI & Neural Networks', image: '/images/tech/ai.jpg' },
  { name: 'Python Development', image: '/images/tech/python.jpg' },
  { name: 'Machine Learning', image: '/images/tech/ml.jpg' },
  { name: 'Java Engineering', image: '/images/tech/java.jpg' },
  { name: '3D Design', image: '/images/tech/3d.jpg' },
  { name: 'Computer Hardware', image: '/images/tech/hardware.jpg' },
  { name: 'Web Development', image: '/images/tech/web.jpg' },
  { name: 'Creative Technology', image: '/images/tech/creative.jpg' },
]


type DragState = {
  active: boolean
  pointerId: number
  startX: number
  startOffset: number
  track: HTMLDivElement | null
}

function TechMarquee() {
  const sectionRef = useRef<HTMLElement>(null)
  const firstTrackRef = useRef<HTMLDivElement>(null)
  const secondTrackRef = useRef<HTMLDivElement>(null)

  const dragRef = useRef<DragState>({
    active: false,
    pointerId: -1,
    startX: 0,
    startOffset: 0,
    track: null,
  })

  useEffect(() => {
    const first = firstTrackRef.current
    const second = secondTrackRef.current
    const section = sectionRef.current

    if (!first || !second || !section) return

    const firstProgress = { x: 0 }
    const secondProgress = { x: 0 }

    const ctx = gsap.context(() => {
      gsap.to(firstProgress, {
        x: () => -first.scrollWidth / 2,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          first.style.setProperty(
            '--scroll-x',
            `${firstProgress.x}px`,
          )
        },
      })

      gsap.fromTo(
        secondProgress,
        {
          x: () => -second.scrollWidth / 2,
        },
        {
          x: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            second.style.setProperty(
              '--scroll-x',
              `${secondProgress.x}px`,
            )
          },
        },
      )

      first.style.setProperty('--scroll-x', '0px')
      second.style.setProperty(
        '--scroll-x',
        `${-second.scrollWidth / 2}px`,
      )
    }, section)

    return () => ctx.revert()
  }, [])

  const startDrag = (
    event: PointerEvent<HTMLDivElement>,
    track: HTMLDivElement | null,
  ) => {
    if (!track || (event.pointerType === 'mouse' && event.button !== 0)) {
      return
    }

    const currentOffset =
      Number.parseFloat(
        track.style.getPropertyValue('--drag-x'),
      ) || 0

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: currentOffset,
      track,
    }

    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.classList.add('is-dragging')
  }

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current

    if (
      !drag.active ||
      drag.pointerId !== event.pointerId ||
      !drag.track
    ) {
      return
    }

    const distance = event.clientX - drag.startX

    drag.track.style.setProperty(
      '--drag-x',
      `${drag.startOffset + distance}px`,
    )
  }

  const stopDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current

    if (!drag.active || drag.pointerId !== event.pointerId) return

    event.currentTarget.classList.remove('is-dragging')

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    drag.active = false
    drag.track = null
  }

  const firstImages = [
    ...techImages.slice(0, 4),
    ...techImages.slice(0, 4),
  ]

  const secondImages = [
    ...techImages.slice(4),
    ...techImages.slice(4),
  ]

  const renderCards = (
    items: typeof techImages,
    prefix: string,
  ) =>
    items.map((item, index) => (
      <div className="marquee-card" key={`${prefix}-${index}`}>
        <img
          src={item.image}
          alt={item.name}
          draggable={false}
        />
        <span>{item.name}</span>
      </div>
    ))

  return (
    <section
      className="tech-marquee"
      ref={sectionRef}
      aria-label="Technology interests"
    >
      <div
        className="tech-marquee-viewport"
        onPointerDown={(event) =>
          startDrag(event, firstTrackRef.current)
        }
        onPointerMove={moveDrag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
      >
        <div className="tech-marquee-track" ref={firstTrackRef}>
          {renderCards(firstImages, 'first')}
        </div>
      </div>

      <div
        className="tech-marquee-viewport"
        onPointerDown={(event) =>
          startDrag(event, secondTrackRef.current)
        }
        onPointerMove={moveDrag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
      >
        <div className="tech-marquee-track" ref={secondTrackRef}>
          {renderCards(secondImages, 'second')}
        </div>
      </div>
    </section>
  )
}

export default TechMarquee
