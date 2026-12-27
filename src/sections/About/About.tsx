
import { useRef } from 'react'
import type { PointerEvent } from 'react'
import gsap from 'gsap'
import './About.css'

const technologies = [
  {
    name: 'JAVA',
    symbol: 'J',
    category: 'BACKEND · OOP',
    description: 'Developing structured applications and backend systems.',
    className: 'java',
  },
  {
    name: 'PYTHON',
    symbol: 'Py',
    category: 'AI · AUTOMATION',
    description: 'Building intelligent applications and data-driven solutions.',
    className: 'python',
  },
  {
    name: 'KOTLIN',
    symbol: 'K',
    category: 'DESKTOP · ANDROID',
    description: 'Creating modern applications with Kotlin and Compose.',
    className: 'kotlin',
  },
  {
    name: 'REACT',
    symbol: 'R',
    category: 'FRONTEND · UI',
    description: 'Building interactive and responsive user experiences.',
    className: 'react',
  },
]

function About() {
  const sectionRef = useRef<HTMLElement>(null)

  const handleCardMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return

    const card = event.currentTarget
    const rect = card.getBoundingClientRect()

    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    card.style.setProperty('--mouse-x', `${x * 100}%`)
    card.style.setProperty('--mouse-y', `${y * 100}%`)

    gsap.to(card, {
      rotateX: (0.5 - y) * 5,
      rotateY: (x - 0.5) * 5,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  const handleCardLeave = (event: PointerEvent<HTMLDivElement>) => {
    gsap.to(event.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="about-container">

        {/* LEFT CONTENT */}
        <div className="about-content">
          <p className="about-kicker">
            <span className="about-kicker-dot" />
            A LITTLE ABOUT THE DEVELOPER
          </p>

          <h2 className="about-heading">
            <span className="about-heading-line">
              I BUILD<span className="accent-dot">.</span>
            </span>

            <span className="about-heading-line outlined">
              I EXPLORE.
            </span>

            <span className="about-heading-line">
              I CREATE<span className="accent-dot">.</span>
            </span>
          </h2>

          <div className="about-description">
            <p className="about-copy">
              I'm Subhajit Das, a Computer Science student specializing
              in Artificial Intelligence and Machine Learning at
              Haldia Institute of Technology.
            </p>

            <p className="about-copy">
              I enjoy building software, exploring AI technologies,
              and creating digital experiences that combine
              engineering with creativity.
            </p>
          </div>

          <div className="about-bottom">
            <a href="#contact" className="about-contact">
              LET'S CONNECT <span>↗</span>
            </a>

            <span className="about-location">
              BASED IN INDIA · BUILDING FOR THE WEB
            </span>
          </div>
        </div>

        {/* RIGHT TECHNOLOGY GRID */}
        <div className="about-visual">

          <div className="about-visual-heading">
            <div>
              <span className="visual-index">01 / TECHNOLOGY</span>
              <h3>
                MY TOOLKIT<span>.</span>
              </h3>
            </div>

            <span className="visual-status">
              <span className="status-dot" />
              CURRENTLY EXPLORING
            </span>
          </div>

          <div className="tech-grid">

            {/* PROGRAMMING LANGUAGE CARDS */}
            {technologies.map((tech, index) => (
              <div
                key={tech.name}
                className={`tech-card ${tech.className}`}
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
              >
                <div className="tech-card-light" />

                <div className="tech-card-top">
                  <span className="tech-card-index">
                    0{index + 1}
                  </span>

                  <span className="tech-card-arrow">↗</span>
                </div>

                <div className="tech-card-main">
                  <div className="tech-card-symbol">
                    {tech.symbol}
                  </div>

                  <div className="tech-card-info">
                    <h4>{tech.name}</h4>
                    <span>{tech.category}</span>
                    <p>{tech.description}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* AI / ML CARD */}
            <div
              className="tech-card ai-card"
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
            >
              <div className="tech-card-light" />

              <div className="ai-card-content">
                <div className="ai-card-symbol">AI/ML</div>

                <div className="ai-card-info">
                  <span className="ai-card-label">
                    EXPLORING INTELLIGENCE
                  </span>

                  <h4>ARTIFICIAL INTELLIGENCE</h4>

                  <p>
                    Machine Learning · Deep Learning · Data Science
                  </p>
                </div>
              </div>
            </div>

          </div>

          <div className="tech-grid-footer">
            <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>

            <span>
              05 TECHNOLOGIES <span className="footer-accent">↗</span>
            </span>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
