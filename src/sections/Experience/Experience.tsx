
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import './Experience.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const experiences = [
  {
    number: '01',
    organisation: 'AIML CLUB',
    institution: 'Haldia Institute of Technology',
    role: 'GRAPHIC DESIGNER LEAD',
    period: 'STUDENT CLUB',
    description:
      'Leading graphic design activities and creating visual identities for technical events, workshops and club initiatives.',
    contributions: [
      'MLvision workshop branding',
      'CONTINUE.DEV tech series creatives',
      'Club recruitment and event posters',
    ],
  },
  {
    number: '02',
    organisation: 'BEZUBAAN',
    institution: 'Haldia Institute of Technology',
    role: 'GRAPHIC DESIGNER',
    period: 'STUDENT CLUB',
    description:
      'Creating visual communication materials for animal welfare initiatives, awareness campaigns and club events.',
    contributions: [
      'ArtWave 1.0 event creatives',
      'Animal welfare awareness posters',
      'Recruitment and event designs',
    ],
  },
  {
    number: '03',
    organisation: 'GDG HIT',
    institution: 'Google Developer Groups',
    role: 'FORMER MEMBER',
    period: 'COMMUNITY',
    description:
      'Participated in the Google Developer Group community at Haldia Institute of Technology.',
    contributions: [
      'Student developer community',
      'Technology-focused activities',
    ],
  },
  {
    number: '04',
    organisation: 'HACKATHON',
    institution: 'Vidyasagar University',
    role: 'TEAM LEADER',
    period: '30 MARCH 2026',
    description:
      'Led a team during a hackathon hosted at Vidyasagar University, collaborating on problem-solving and project development.',
    contributions: [
      'Team leadership',
      'Collaborative problem-solving',
      'Hackathon project development',
    ],
  },
  {
    number: '05',
    organisation: 'HACKATHON',
    institution: 'Jadavpur University — Salt Lake Campus',
    role: 'TEAM LEADER',
    period: '20–21 NOVEMBER 2026',
    description:
      'Led a team in a two-day hackathon at Jadavpur University, focusing on collaboration, technical execution and solution development.',
    contributions: [
      'Team leadership',
      'Technical collaboration',
      'Two-day hackathon participation',
    ],
  },
]

function Experience() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // --------------------------------
        // Heading animation
        // --------------------------------

        const headingTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.experience-header',
            start: 'top 82%',
            once: true,
          },
        })

        headingTimeline
          .fromTo(
            '.experience-eyebrow',
            {
              y: 25,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: 'power3.out',
            }
          )
          .fromTo(
            '.experience-header h2',
            {
              y: 85,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              ease: 'power4.out',
            },
            '-=0.25'
          )
          .fromTo(
            '.experience-intro',
            {
              y: 30,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: 'power3.out',
            },
            '-=0.5'
          )

        // --------------------------------
        // Eyebrow dot animation
        // --------------------------------

        gsap.to('.experience-dot', {
          scale: 1.5,
          opacity: 0.6,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })

        // --------------------------------
        // Individual experience cards
        // --------------------------------

        const cards = gsap.utils.toArray<HTMLElement>(
          '.experience-card'
        )

        cards.forEach((card, index) => {
          const top = card.querySelector('.experience-card-top')
          const identity = card.querySelector('.experience-identity')
          const role = card.querySelector('.experience-role')
          const description = card.querySelector(
            '.experience-details > p'
          )
          const contributions = card.querySelectorAll(
            '.experience-contributions span'
          )
          const bottom = card.querySelector('.experience-card-bottom')

          const cardTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          })

          // Alternate card entrance direction.
          cardTimeline.fromTo(
            card,
            {
              x: index % 2 === 0 ? -55 : 55,
              y: 30,
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: 'power3.out',
            }
          )

          // Card content reveals sequentially.
          cardTimeline
            .fromTo(
              top,
              {
                y: 15,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.45,
                ease: 'power2.out',
              },
              '-=0.4'
            )
            .fromTo(
              identity,
              {
                y: 25,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                ease: 'power3.out',
              },
              '-=0.2'
            )
            .fromTo(
              role,
              {
                x: 20,
                opacity: 0,
              },
              {
                x: 0,
                opacity: 1,
                duration: 0.45,
                ease: 'power2.out',
              },
              '-=0.25'
            )
            .fromTo(
              description,
              {
                y: 18,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                ease: 'power2.out',
              },
              '-=0.2'
            )
            .fromTo(
              contributions,
              {
                y: 15,
                scale: 0.94,
                opacity: 0,
              },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.4,
                stagger: 0.09,
                ease: 'power3.out',
              },
              '-=0.15'
            )
            .fromTo(
              bottom,
              {
                y: 15,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.4,
                ease: 'power2.out',
              },
              '-=0.15'
            )
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      className="experience section-padding"
      id="experience"
      ref={sectionRef}
    >
      <div className="experience-header">
        <div className="experience-eyebrow">
          <span className="experience-dot" />
          BEYOND THE CLASSROOM
        </div>

        <h2>
          EXPERIENCE
          <br />
          <span>& LEADERSHIP.</span>
        </h2>

        <p className="experience-intro">
          Building communities, leading teams, creating visual
          experiences and contributing beyond academics.
        </p>
      </div>

      <div className="experience-list">
        {experiences.map((experience) => (
          <article
            className="experience-card"
            key={experience.number}
          >
            <div className="experience-card-top">
              <span>{experience.number} / EXPERIENCE</span>
              <span>{experience.period}</span>
            </div>

            <div className="experience-card-main">
              <div className="experience-identity">
                <h3>{experience.organisation}</h3>
                <span>{experience.institution}</span>
              </div>

              <div className="experience-details">
                <span className="experience-role">
                  {experience.role}
                </span>

                <p>{experience.description}</p>

                <div className="experience-contributions">
                  {experience.contributions.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="experience-card-bottom">
              <span>SUBHAJIT DAS</span>
              <span>EXPERIENCE & LEADERSHIP ↗</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience
