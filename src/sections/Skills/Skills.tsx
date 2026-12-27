
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import './Skills.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const skillGroups = [
  {
    number: '01',
    category: 'PROGRAMMING LANGUAGES',
    skills: ['Java', 'Python', 'C', 'Kotlin', 'SQL'],
  },
  {
    number: '02',
    category: 'FRONTEND DEVELOPMENT',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    number: '03',
    category: 'BACKEND DEVELOPMENT',
    skills: ['Spring Boot', 'FastAPI', 'REST APIs'],
  },
  {
    number: '04',
    category: 'AI / MACHINE LEARNING',
    skills: [
      'NumPy',
      'Pandas',
      'PyTorch',
      'TensorFlow Java',
      'Scikit-learn',
      'XGBoost4j',
      'ONNX Runtime Java',
    ],
  },
  {
    number: '05',
    category: 'TOOLS & WORKFLOW',
    skills: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Vite', 'Canva', 'Figma'],
  },
]

function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Heading animation
        const headingTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.skills-heading',
            start: 'top 85%',
            once: true,
          },
        })

        headingTimeline
          .from('.skills-eyebrow', {
            y: 25,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
          })
          .from(
            '.skills-heading h2',
            {
              y: 90,
              opacity: 0,
              duration: 1.1,
              ease: 'power4.out',
            },
            '-=0.25'
          )
          .from(
            '.skills-heading > p',
            {
              y: 30,
              opacity: 0,
              duration: 0.7,
              ease: 'power3.out',
            },
            '-=0.45'
          )

        // Dot pulse
        gsap.to('.skills-dot', {
          scale: 1.5,
          opacity: 0.65,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })

        // Category and skill tag animations
        const groups = gsap.utils.toArray<HTMLElement>(
          '.skills-group'
        )

        groups.forEach((group, index) => {
          const tags = group.querySelectorAll('.skill-tag')

          const groupTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: group,
              start: 'top 85%',
              once: true,
            },
          })

          groupTimeline
            .from(group, {
              x: index % 2 === 0 ? -45 : 45,
              y: 25,
              opacity: 0,
              duration: 0.8,
              ease: 'power3.out',
            })
            .from(
              tags,
              {
                y: 18,
                scale: 0.9,
                opacity: 0,
                duration: 0.45,
                stagger: 0.07,
                ease: 'power3.out',
              },
              '-=0.25'
            )
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      className="skills section-padding"
      id="skills"
      ref={sectionRef}
    >
      <div className="skills-heading">
        <div className="skills-eyebrow">
          <span className="skills-dot" />
          MY TECH STACK
        </div>

        <h2>
          SKILLS &
          <br />
          <span>TECHNOLOGIES.</span>
        </h2>

        <p>
          Technologies and tools I use to build software,
          explore intelligent systems and bring ideas to life.
        </p>
      </div>

      <div className="skills-list">
        {skillGroups.map((group) => (
          <article className="skills-group" key={group.number}>
            <div className="skills-group-number">
              {group.number}
            </div>

            <div className="skills-group-content">
              <h3>{group.category}</h3>

              <div className="skills-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <span className="skills-arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
