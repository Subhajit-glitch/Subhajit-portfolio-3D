
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../../data/projects'
import ProjectCard from './ProjectCard'
import './Projects.css'

gsap.registerPlugin(ScrollTrigger)

function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const stackRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const stack = stackRef.current

    if (!section || !stack || projects.length < 2) return

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(
        '.project-card',
        stack
      )

      if (cards.length < 2) return

      const total = cards.length
      let currentIndex = 0
      let isAnimating = false
      let wheelAccumulator = 0
      let wheelReset: ReturnType<typeof setTimeout>

      let touchStartX = 0
      let touchStartY = 0
      let touchStarted = false

      // --------------------------------
      // Heading and section animations
      // --------------------------------

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const headerTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.projects-header',
            start: 'top 82%',
            once: true,
          },
        })

        headerTimeline
          .from('.projects-index', {
            y: 25,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
          })
          .from(
            '.projects-heading',
            {
              y: 100,
              opacity: 0,
              duration: 1.2,
              ease: 'power4.out',
            },
            '-=0.2'
          )
          .from(
            '.projects-intro',
            {
              y: 30,
              opacity: 0,
              duration: 0.7,
              ease: 'power3.out',
            },
            '-=0.5'
          )

        gsap.fromTo(
          stack,
          {
            y: 65,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stack,
              start: 'top 85%',
              once: true,
            },
          }
        )

        gsap.from('.projects-footer', {
          y: 35,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-footer',
            start: 'top 90%',
            once: true,
          },
        })
      })

      // --------------------------------
      // Project card content animations
      // --------------------------------

      const revealCardContent = (card: HTMLElement) => {
        const elements = [
          card.querySelector('.project-card-top'),
          card.querySelector('.project-info h3'),
          card.querySelector('.project-description'),
          card.querySelector('.project-technologies'),
          card.querySelector('.project-link'),
        ].filter(Boolean) as HTMLElement[]

        const preview = card.querySelector('.project-preview')
        const technologyTags = card.querySelectorAll(
          '.project-technologies span'
        )

        gsap.fromTo(
          elements,
          {
            y: 25,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            overwrite: 'auto',
          }
        )

        if (preview) {
          gsap.fromTo(
            preview,
            {
              scale: 0.95,
              opacity: 0,
            },
            {
              scale: 1,
              opacity: 1,
              duration: 0.7,
              delay: 0.15,
              ease: 'power3.out',
              overwrite: 'auto',
            }
          )
        }

        gsap.fromTo(
          technologyTags,
          {
            y: 10,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.05,
            delay: 0.2,
            ease: 'power3.out',
            overwrite: 'auto',
          }
        )
      }

      // --------------------------------
      // Initial card positions
      // --------------------------------

      cards.forEach((card, index) => {
        gsap.set(card, {
          yPercent: index === 0 ? 0 : 110,
          scale: 1,
          opacity: 1,
          zIndex: index + 1,
          transformOrigin: 'center top',
        })

        if (index !== 0) {
          gsap.set(
            card.querySelectorAll(
              '.project-card-top, .project-info h3, .project-description, .project-technologies, .project-link, .project-preview'
            ),
            {
              opacity: 0,
            }
          )
        }
      })

      ScrollTrigger.create({
        trigger: stack,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          revealCardContent(cards[0])
        },
      })

      // --------------------------------
      // Card navigation
      // --------------------------------

      const moveCard = (direction: number) => {
        if (isAnimating || direction === 0) return

        isAnimating = true

        const nextIndex =
          (currentIndex + direction + total) % total

        const currentCard = cards[currentIndex]
        const nextCard = cards[nextIndex]

        const topLayer = total + 10

        gsap.set(nextCard, {
          yPercent: direction > 0 ? 110 : -110,
          scale: 1,
          opacity: 1,
          zIndex: topLayer,
        })

        gsap.set(currentCard, {
          zIndex: topLayer - 1,
        })

        revealCardContent(nextCard)

        gsap.timeline({
          defaults: {
            duration: 0.85,
            ease: 'power2.inOut',
          },
          onComplete: () => {
            gsap.set(currentCard, {
              yPercent: direction > 0 ? 110 : -110,
              scale: 1,
              opacity: 1,
              zIndex: currentIndex + 1,
            })

            gsap.set(
              currentCard.querySelectorAll(
                '.project-card-top, .project-info h3, .project-description, .project-technologies, .project-link, .project-preview'
              ),
              {
                opacity: 0,
              }
            )

            currentIndex = nextIndex
            isAnimating = false
          },
        })
          .to(
            currentCard,
            {
              yPercent: direction > 0 ? -110 : 110,
              scale: 0.94,
              opacity: 0.35,
            },
            0
          )
          .to(
            nextCard,
            {
              yPercent: 0,
              scale: 1,
              opacity: 1,
            },
            0
          )
      }

      // --------------------------------
      // Desktop mouse wheel navigation
      // --------------------------------

      const handleWheel = (event: WheelEvent) => {
        event.preventDefault()

        if (isAnimating) return

        wheelAccumulator += event.deltaY

        clearTimeout(wheelReset)

        wheelReset = setTimeout(() => {
          wheelAccumulator = 0
        }, 140)

        if (wheelAccumulator >= 45) {
          wheelAccumulator = 0
          moveCard(1)
        } else if (wheelAccumulator <= -45) {
          wheelAccumulator = 0
          moveCard(-1)
        }
      }

      // --------------------------------
      // Mobile touch navigation
      // --------------------------------

      const handleTouchStart = (event: TouchEvent) => {
        if (event.touches.length !== 1) {
          touchStarted = false
          return
        }

        touchStartX = event.touches[0].clientX
        touchStartY = event.touches[0].clientY
        touchStarted = true
      }

      const handleTouchEnd = (event: TouchEvent) => {
        if (!touchStarted || isAnimating) return

        touchStarted = false

        const target = event.target

        if (
          target instanceof Element &&
          target.closest('a, button')
        ) {
          return
        }

        const touch = event.changedTouches[0]

        const deltaX = touch.clientX - touchStartX
        const deltaY = touch.clientY - touchStartY

        const horizontalSwipe = Math.abs(deltaX) > 50
        const mostlyHorizontal =
          Math.abs(deltaX) > Math.abs(deltaY) * 1.3

        if (horizontalSwipe && mostlyHorizontal) {
          moveCard(deltaX < 0 ? 1 : -1)
        }
      }

      const handleTouchCancel = () => {
        touchStarted = false
      }

      stack.addEventListener('wheel', handleWheel, {
        passive: false,
      })

      stack.addEventListener('touchstart', handleTouchStart, {
        passive: true,
      })

      stack.addEventListener('touchend', handleTouchEnd, {
        passive: true,
      })

      stack.addEventListener('touchcancel', handleTouchCancel)

      return () => {
        stack.removeEventListener('wheel', handleWheel)
        stack.removeEventListener('touchstart', handleTouchStart)
        stack.removeEventListener('touchend', handleTouchEnd)
        stack.removeEventListener('touchcancel', handleTouchCancel)

        clearTimeout(wheelReset)
        mm.revert()
      }
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      className="projects section-padding"
      id="projects"
      ref={sectionRef}
    >
      <div className="container">
        <div className="projects-header">
          <span className="projects-index">
            03 / SELECTED WORK
          </span>

          <h2 className="projects-heading">
            SELECTED
            <br />
            <span>PROJECTS.</span>
          </h2>

          <p className="projects-intro">
            A collection of things I've built, explored,
            and brought to life through code.
          </p>
        </div>

        <div className="projects-stack" ref={stackRef}>
          {projects.map((project) => (
            <ProjectCard
              key={project.number}
              project={project}
            />
          ))}
        </div>

        <div className="projects-footer">
          <span>MORE EXPERIMENTS COMING SOON</span>

          <a
            href="https://github.com/Subhajit-glitch"
            target="_blank"
            rel="noopener noreferrer"
          >
            EXPLORE GITHUB ↗
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects