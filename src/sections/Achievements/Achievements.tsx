
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import './Achievements.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const achievements = [
  {
    number: '01',
    category: 'HACKATHON',
    title: 'Vidyasagar University',
    role: 'TEAM LEADER',
    date: '30 MARCH 2026',
    description:
      'Led a team during a hackathon hosted at Vidyasagar University.',
  },
  {
    number: '02',
    category: 'HACKATHON',
    title: 'Jadavpur University',
    role: 'TEAM LEADER',
    date: '20–21 NOVEMBER 2026',
    description:
      'Led a team during a two-day hackathon at the Salt Lake Campus.',
  },
  {
    number: '03',
    category: 'STUDENT LEADERSHIP',
    title: 'AIML Club — HIT',
    role: 'GRAPHIC DESIGNER LEAD',
    date: 'CLUB CONTRIBUTION',
    description:
      'Contributed to technical workshop branding, recruitment campaigns and the CONTINUE.DEV tech series.',
  },
  {
    number: '04',
    category: 'STUDENT COMMUNITY',
    title: 'Bezubaan — HIT',
    role: 'GRAPHIC DESIGNER',
    date: 'CLUB CONTRIBUTION',
    description:
      'Created visual content for animal welfare awareness campaigns and ArtWave 1.0.',
  },
]

function Achievements() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heading = sectionRef.current?.querySelector(
          '.achievements-header h2'
        )

        const cards = gsap.utils.toArray<HTMLElement>(
          '.achievement-card'
        )

        // Heading entrance
        if (heading) {
          gsap.from(heading, {
            y: 55,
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

        // Header supporting content
        gsap.from(
          '.achievements-eyebrow, .achievements-header > p',
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
            stagger: 0.18,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.achievements-header',
              start: 'top 80%',
              once: true,
            },
          }
        )

        // Alternating card entrance
        cards.forEach((card, index) => {
          gsap.from(card, {
            x: index % 2 === 0 ? -45 : 45,
            y: 25,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          })
        })

        // Eyebrow indicator pulse
        gsap.to('.achievements-dot', {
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
      className="achievements section-padding"
      id="achievements"
      ref={sectionRef}
    >
      <div className="achievements-header">
        <div className="achievements-eyebrow">
          <span className="achievements-dot" />
          MILESTONES & CONTRIBUTIONS
        </div>

        <h2>
          BEYOND
          <br />
          <span>THE CODE.</span>
        </h2>

        <p>
          Hackathon participation, team leadership and
          contributions to student communities.
        </p>
      </div>

      <div className="achievements-list">
        {achievements.map((item) => (
          <article
            className="achievement-card"
            key={item.number}
          >
            <div className="achievement-top">
              <span>{item.number} / HIGHLIGHT</span>
              <span>{item.category}</span>
            </div>

            <div className="achievement-content">
              <div>
                <span className="achievement-role">
                  {item.role}
                </span>

                <h3>{item.title}</h3>
              </div>

              <div className="achievement-details">
                <p>{item.description}</p>
                <span>{item.date}</span>
              </div>
            </div>

            <div className="achievement-bottom">
              <span>SUBHAJIT DAS</span>
              <span>LEARNING THROUGH EXPERIENCE ↗</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Achievements
