
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import './Education.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const education = [
  {
    number: '01',
    level: 'UNDERGRADUATE',
    institution: 'HALDIA INSTITUTE OF TECHNOLOGY',
    degree: 'B.TECH',
    specialization: 'Computer Science & Engineering',
    detail: 'Artificial Intelligence & Machine Learning',
    period: '2024 — 2028',
    status: 'CURRENTLY PURSUING',
  },
  {
    number: '02',
    level: 'HIGHER SECONDARY',
    institution: 'Vivekananda Institution · CISCE',
    degree: 'CLASS XII',
    specialization: 'Science Stream',
    detail: 'Physics · Chemistry · Mathematics · Computer Applications',
    period: 'COMPLETED',
    status: 'COMPLETED',
  },
  {
    number: '03',
    level: 'SECONDARY',
    institution: 'Vivekananda Institution · CISCE',
    degree: 'CLASS X',
    specialization: 'Secondary Education',
    detail: 'Indian Certificate of Secondary Education',
    period: 'COMPLETED',
    status: 'COMPLETED',
  },
]

function Education() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Heading entrance
        const heading = sectionRef.current?.querySelector(
          '.education-header h2'
        )

        const accent = sectionRef.current?.querySelector(
          '.education-header h2 span'
        )

        if (heading) {
          gsap.from(heading, {
            y: 65,
            opacity: 0,
            duration: 1.1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 82%',
              once: true,
            },
          })
        }

        if (accent) {
          gsap.from(accent, {
            y: 25,
            opacity: 0,
            duration: 0.9,
            delay: 0.25,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: accent,
              start: 'top 82%',
              once: true,
            },
          })
        }

        // Header supporting elements
        gsap.from(
          '.education-eyebrow, .education-header > p',
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
            stagger: 0.18,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.education-header',
              start: 'top 80%',
              once: true,
            },
          }
        )

        // Education cards reveal alternately
        const cards = gsap.utils.toArray<HTMLElement>(
          '.education-card'
        )

        cards.forEach((card, index) => {
          gsap.from(card, {
            x: index % 2 === 0 ? -55 : 55,
            y: 25,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 87%',
              once: true,
            },
          })

          // Inner content appears slightly after the card.
          const content = card.querySelector(
            '.education-card-content'
          )

          if (content) {
            gsap.from(content.children, {
              y: 25,
              opacity: 0,
              duration: 0.7,
              stagger: 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                once: true,
              },
            })
          }
        })

        // Eyebrow indicator pulse
        gsap.to('.education-dot', {
          scale: 1.5,
          opacity: 0.65,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      className="education section-padding"
      id="education"
      ref={sectionRef}
    >
      <div className="education-header">
        <div className="education-eyebrow">
          <span className="education-dot" />
          ACADEMIC BACKGROUND
        </div>

        <h2>
          THE
          <br />
          <span>FOUNDATION.</span>
        </h2>

        <p>
          My academic journey and the foundation behind
          my interest in software engineering and
          artificial intelligence.
        </p>
      </div>

      <div className="education-list">
        {education.map((item) => (
          <article
            className="education-card"
            key={item.number}
          >
            <div className="education-card-top">
              <span>{item.number} / EDUCATION</span>
              <span>{item.level}</span>
            </div>

            <div className="education-card-content">
              <div className="education-main">
                <span className="education-status">
                  {item.status}
                </span>

                <h3>{item.degree}</h3>

                <span className="education-institution">
                  {item.institution}
                </span>
              </div>

              <div className="education-details">
                <h4>{item.specialization}</h4>
                <p>{item.detail}</p>

                <span className="education-period">
                  {item.period}
                </span>
              </div>
            </div>

            <div className="education-card-bottom">
              <span>SUBHAJIT DAS</span>
              <span>ACADEMIC JOURNEY ↗</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Education
