
import { Link } from 'react-router-dom'

const screenshots = [
  {
    src: '/images/projects/ai-foley-studio/overview.webp',
    title: 'Product Overview',
    description: 'The application landing page and its core concept.',
    number: '01',
  },
  {
    src: '/images/projects/ai-foley-studio/features.webp',
    title: 'Application Features',
    description: 'An overview of the AI Foley generation workflow.',
    number: '02',
  },
  {
    src: '/images/projects/ai-foley-studio/application.webp',
    title: 'Desktop Application',
    description: 'Video upload, generation settings, preview and export interface.',
    number: '03',
  },
]

function AIFoleyDetails() {
  return (
    <main className="project-details-page">

      {/* Navigation */}
      <nav className="case-nav">
        <Link to="/" className="case-back-link">
          <span>←</span> BACK TO PORTFOLIO
        </Link>

        <span className="case-nav-label">
          PROJECT CASE STUDY / 04
        </span>
      </nav>

      {/* Hero */}
      <section className="case-hero">
        <div className="case-eyebrow">
          <span className="case-dot" />
          AI / DESKTOP APPLICATION
        </div>

        <h1>
          AI FOLEY
          <br />
          <span>STUDIO.</span>
        </h1>

        <p className="case-hero-description">
          Bringing videos to life through AI-powered
          sound effects generation.
        </p>

        <div className="case-hero-meta">
          <div>
            <span>PROJECT TYPE</span>
            <strong>Desktop Application</strong>
          </div>
          <div>
            <span>FRONTEND</span>
            <strong>Kotlin / Compose Desktop</strong>
          </div>
          <div>
            <span>BACKEND</span>
            <strong>Python / FastAPI</strong>
          </div>
          <div>
            <span>AI MODEL</span>
            <strong>MMAudio</strong>
          </div>
        </div>
      </section>

      {/* Main Screenshot */}
      <section className="case-cover">
        <div className="case-image-frame">
          <img
            src={screenshots[0].src}
            alt="AI Foley Studio application landing page"
          />
        </div>

        <span className="case-image-caption">
          FIG 01 — AI FOLEY STUDIO PRODUCT INTERFACE
        </span>
      </section>

      {/* Overview */}
      <section className="case-section case-overview">
        <div className="case-section-label">
          <span>01 / OVERVIEW</span>
          <span>THE PROJECT</span>
        </div>

        <div className="case-overview-grid">
          <h2>
            SOUND
            <br />
            MEETS
            <br />
            <span>INTELLIGENCE.</span>
          </h2>

          <div className="case-body">
            <p>
              AI Foley Studio is an AI-powered desktop
              application designed to generate sound effects
              for video content.
            </p>

            <p>
              The application combines a Kotlin Compose
              Desktop frontend with a Python FastAPI backend,
              connecting the user interface to an AI-powered
              audio generation pipeline.
            </p>

            <p>
              Its goal is to simplify the process of creating
              context-aware Foley audio and combining it
              with video content.
            </p>
          </div>
        </div>
      </section>

      {/* Problem and Solution */}
      <section className="case-section case-problem">
        <div className="case-section-label">
          <span>02 / THE IDEA</span>
          <span>PROBLEM & APPROACH</span>
        </div>

        <div className="case-two-column">
          <article className="case-info-card">
            <span className="case-card-number">01</span>
            <span className="case-card-label">THE PROBLEM</span>

            <h3>Sound design takes time.</h3>

            <p>
              Adding suitable Foley sound effects to video
              content can require manual searching, recording,
              editing and synchronization.
            </p>
          </article>

          <article className="case-info-card case-accent-card">
            <span className="case-card-number">02</span>
            <span className="case-card-label">THE APPROACH</span>

            <h3>Generate sound with AI.</h3>

            <p>
              AI Foley Studio explores an automated workflow
              that uses video content as input for generating
              corresponding sound effects.
            </p>
          </article>
        </div>
      </section>

      {/* Features */}
      <section className="case-section">
        <div className="case-section-label">
          <span>03 / CAPABILITIES</span>
          <span>CORE FEATURES</span>
        </div>

        <h2 className="case-section-heading">
          BUILT FOR
          <br />
          <span>CREATIVE WORKFLOWS.</span>
        </h2>

        <div className="case-feature-grid">
          {[
            {
              number: '01',
              title: 'Video Input',
              description: 'Upload video files for the Foley generation workflow.',
            },
            {
              number: '02',
              title: 'AI Sound Generation',
              description: 'Generate context-aware sound effects using the MMAudio integration.',
            },
            {
              number: '03',
              title: 'Processing Controls',
              description: 'Configure processing chunk duration and preview volume.',
            },
            {
              number: '04',
              title: 'Audio Preview',
              description: 'Preview the generated video and audio output.',
            },
            {
              number: '05',
              title: 'Video Export',
              description: 'Combine generated audio with the video and export the result as MP4.',
            },
            {
              number: '06',
              title: 'Desktop Experience',
              description: 'A dedicated desktop interface built with Kotlin Compose Desktop.',
            },
          ].map((feature) => (
            <article className="case-feature" key={feature.number}>
              <span>{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="case-feature-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section className="case-section case-architecture">
        <div className="case-section-label">
          <span>04 / UNDER THE HOOD</span>
          <span>SYSTEM ARCHITECTURE</span>
        </div>

        <h2 className="case-section-heading">
          HOW IT
          <br />
          <span>WORKS.</span>
        </h2>

        <p className="case-section-intro">
          The system separates the desktop interface from
          the AI processing backend, communicating through
          HTTP over a network.
        </p>

        <div className="architecture-flow">
          <div className="architecture-node">
            <span className="architecture-index">01</span>
            <span className="architecture-type">FRONTEND</span>
            <h3>Kotlin</h3>
            <p>Compose Desktop</p>
            <span className="architecture-detail">
              User interface and video input
            </span>
          </div>

          <div className="architecture-connector">
            <span>HTTP REQUEST</span>
            <div>→</div>
          </div>

          <div className="architecture-node">
            <span className="architecture-index">02</span>
            <span className="architecture-type">BACKEND</span>
            <h3>FastAPI</h3>
            <p>Python</p>
            <span className="architecture-detail">
              API and processing orchestration
            </span>
          </div>

          <div className="architecture-connector">
            <span>MODEL INFERENCE</span>
            <div>→</div>
          </div>

          <div className="architecture-node architecture-ai-node">
            <span className="architecture-index">03</span>
            <span className="architecture-type">AI ENGINE</span>
            <h3>MMAudio</h3>
            <p>Generative Audio</p>
            <span className="architecture-detail">
              Sound generation pipeline
            </span>
          </div>
        </div>

        <div className="architecture-note">
          <span className="case-dot" />
          The frontend communicates with a separately running
          backend over the local network.
        </div>
      </section>

      {/* Technology Stack */}
      <section className="case-section">
        <div className="case-section-label">
          <span>05 / TECHNOLOGIES</span>
          <span>TECH STACK</span>
        </div>

        <h2 className="case-section-heading">
          THE TOOLS
          <br />
          <span>BEHIND IT.</span>
        </h2>

        <div className="case-tech-grid">
          {[
            ['Kotlin', 'Desktop application development'],
            ['Compose Desktop', 'User interface'],
            ['Python', 'Backend development'],
            ['FastAPI', 'HTTP API and backend services'],
            ['MMAudio', 'AI audio generation'],
            ['Gradle', 'Build and dependency management'],
          ].map(([name, description], index) => (
            <div className="case-tech-item" key={name}>
              <span>0{index + 1}</span>
              <div>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
              <span className="case-tech-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* Challenges */}
      <section className="case-section case-challenges">
        <div className="case-section-label">
          <span>06 / DEVELOPMENT</span>
          <span>TECHNICAL CHALLENGES</span>
        </div>

        <h2 className="case-section-heading">
          BEYOND
          <br />
          <span>THE INTERFACE.</span>
        </h2>

        <div className="case-body case-challenge-body">
          <p>
            Building the application involved connecting
            two different technology environments: a
            Kotlin-based desktop frontend and a Python
            backend responsible for AI processing.
          </p>

          <p>
            Another major area was integrating the MMAudio
            model and managing its checkpoint requirements,
            backend readiness and video-processing workflow.
          </p>

          <p>
            Working through these challenges provided
            practical experience in desktop development,
            API communication and AI model integration.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="case-section case-gallery">
        <div className="case-section-label">
          <span>07 / VISUALS</span>
          <span>APPLICATION GALLERY</span>
        </div>

        <h2 className="case-section-heading">
          INSIDE THE
          <br />
          <span>APPLICATION.</span>
        </h2>

        <div className="case-gallery-grid">
          {screenshots.map((screenshot) => (
            <figure className="case-gallery-item" key={screenshot.number}>
              <div className="case-gallery-image">
                <img
                  src={screenshot.src}
                  alt={screenshot.title}
                  loading="lazy"
                />
              </div>

              <figcaption>
                <span>
                  {screenshot.number} / {screenshot.title}
                </span>
                <p>{screenshot.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="case-footer">
        <span className="case-footer-label">
          HAVE A LOOK AT THE SOURCE
        </span>

        <h2>
          BUILT WITH
          <br />
          <span>CURIOSITY.</span>
        </h2>

        <a
          href="https://github.com/codebysaswata/Ai-Foley-Studio"
          target="_blank"
          rel="noopener noreferrer"
          className="case-github-link"
        >
          VIEW GITHUB REPOSITORY ↗
        </a>

        <div className="case-footer-bottom">
          <Link to="/">← BACK TO PORTFOLIO</Link>
          <span>AI FOLEY STUDIO / CASE STUDY</span>
        </div>
      </footer>
    </main>
  )
}

export default AIFoleyDetails
