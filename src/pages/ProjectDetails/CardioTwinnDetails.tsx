
import { Link } from 'react-router-dom'

const visualSections = [
  {
    number: '01',
    title: 'SYSTEM DASHBOARD',
    description: 'Dashboard overview and system interface.',
    image: '',
  },
  {
    number: '02',
    title: 'LIVE ECG MONITORING',
    description: 'ECG waveform and monitoring interface.',
    image: '',
  },
  {
    number: '03',
    title: 'HEARTBEAT ANALYTICS',
    description: 'Heartbeat classification and analytics interface.',
    image: '',
  },
]

function CardioTwinnDetails() {
  return (
    <main className="project-details-page">

      {/* Navigation */}
      <nav className="case-nav">
        <Link to="/" className="case-back-link">
          <span>←</span> BACK TO PORTFOLIO
        </Link>

        <span className="case-nav-label">
          PROJECT CASE STUDY / 03
        </span>
      </nav>

      {/* Hero */}
      <section className="case-hero">
        <div className="case-eyebrow">
          <span className="case-dot" />
          AI / IOT / HEALTHCARE TECHNOLOGY
        </div>

        <h1>
          CARDIO
          <br />
          <span>TWINN.</span>
        </h1>

        <p className="case-hero-description">
          Connecting ECG hardware, backend processing
          and machine learning for heartbeat analysis.
        </p>

        <div className="case-hero-meta">
          <div>
            <span>PROJECT TYPE</span>
            <strong>IoT / Healthcare Technology</strong>
          </div>

          <div>
            <span>BACKEND</span>
            <strong>Python / FastAPI</strong>
          </div>

          <div>
            <span>HARDWARE</span>
            <strong>ESP32</strong>
          </div>

          <div>
            <span>ML INFERENCE</span>
            <strong>ONNX</strong>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="case-section case-overview">
        <div className="case-section-label">
          <span>01 / OVERVIEW</span>
          <span>THE PROJECT</span>
        </div>

        <div className="case-overview-grid">
          <h2>
            CONNECTING
            <br />
            <span>HEART & TECH.</span>
          </h2>

          <div className="case-body">
            <p>
              CardioTwinn is an IoT and machine-learning
              based ECG monitoring project that connects
              hardware-based data acquisition with
              backend processing and heartbeat analysis.
            </p>

            <p>
              An ESP32-based device captures ECG signals
              and sends the collected data to a Python
              FastAPI backend through HTTP.
            </p>

            <p>
              The backend processes ECG data and uses
              an ONNX model to classify individual
              heartbeats.
            </p>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="case-section case-problem">
        <div className="case-section-label">
          <span>02 / THE IDEA</span>
          <span>SYSTEM APPROACH</span>
        </div>

        <div className="case-two-column">
          <article className="case-info-card">
            <span className="case-card-number">01</span>
            <span className="case-card-label">DATA ACQUISITION</span>

            <h3>Capture ECG signals.</h3>

            <p>
              The ESP32-based hardware captures ECG
              signals and transfers the data to the
              backend through HTTP.
            </p>
          </article>

          <article className="case-info-card case-accent-card">
            <span className="case-card-number">02</span>
            <span className="case-card-label">INTELLIGENT PROCESSING</span>

            <h3>Classify heartbeats.</h3>

            <p>
              The backend uses an ONNX model to perform
              individual heartbeat classification.
            </p>
          </article>
        </div>
      </section>

      {/* Architecture */}
      <section className="case-section case-architecture">
        <div className="case-section-label">
          <span>03 / UNDER THE HOOD</span>
          <span>SYSTEM ARCHITECTURE</span>
        </div>

        <h2 className="case-section-heading">
          HOW THE
          <br />
          <span>SYSTEM WORKS.</span>
        </h2>

        <p className="case-section-intro">
          The system connects hardware-based ECG acquisition
          with backend processing and machine-learning inference.
        </p>

        <div className="architecture-flow">
          <div className="architecture-node">
            <span className="architecture-index">01</span>
            <span className="architecture-type">HARDWARE</span>
            <h3>ESP32</h3>
            <p>ECG Acquisition</p>
            <span className="architecture-detail">
              Signal capture and HTTP transmission
            </span>
          </div>

          <div className="architecture-connector">
            <span>HTTP DATA</span>
            <div>→</div>
          </div>

          <div className="architecture-node">
            <span className="architecture-index">02</span>
            <span className="architecture-type">BACKEND</span>
            <h3>FastAPI</h3>
            <p>Python</p>
            <span className="architecture-detail">
              Data ingestion and processing
            </span>
          </div>

          <div className="architecture-connector">
            <span>MODEL INFERENCE</span>
            <div>→</div>
          </div>

          <div className="architecture-node architecture-ai-node">
            <span className="architecture-index">03</span>
            <span className="architecture-type">ML ENGINE</span>
            <h3>ONNX</h3>
            <p>Heartbeat Classification</p>
            <span className="architecture-detail">
              Individual heartbeat classification
            </span>
          </div>
        </div>

        <div className="architecture-note">
          <span className="case-dot" />
          ECG data is transmitted from the ESP32 to the
          FastAPI backend through HTTP.
        </div>
      </section>

      {/* Core Components */}
      <section className="case-section">
        <div className="case-section-label">
          <span>04 / CAPABILITIES</span>
          <span>CORE COMPONENTS</span>
        </div>

        <h2 className="case-section-heading">
          HARDWARE
          <br />
          <span>MEETS INTELLIGENCE.</span>
        </h2>

        <div className="case-feature-grid">
          {[
            {
              number: '01',
              title: 'ECG Acquisition',
              description:
                'Captures ECG signals using an ESP32-based hardware setup.',
            },
            {
              number: '02',
              title: 'HTTP Data Transfer',
              description:
                'Transfers acquired ECG data from the ESP32 to the backend.',
            },
            {
              number: '03',
              title: 'Backend Processing',
              description:
                'Uses Python and FastAPI for data ingestion and processing.',
            },
            {
              number: '04',
              title: 'Heartbeat Classification',
              description:
                'Uses an ONNX model to classify individual heartbeats.',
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

      {/* Visual Placeholders */}
      <section className="case-section case-gallery">
        <div className="case-section-label">
          <span>05 / VISUALS</span>
          <span>PROJECT INTERFACE</span>
        </div>

        <h2 className="case-section-heading">
          INSIDE THE
          <br />
          <span>SYSTEM.</span>
        </h2>

        <div className="case-gallery-grid">
          {visualSections.map((section) => (
            <figure className="case-gallery-item" key={section.number}>
              <div className="case-gallery-image">
                {section.image ? (
                  <img
                    src={section.image}
                    alt={section.title}
                    loading="lazy"
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      minHeight: '260px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '12px',
                      border: '1px dashed rgba(180,255,99,0.3)',
                      background: '#101010',
                      color: '#929292',
                      textAlign: 'center',
                      padding: '24px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '32px',
                        color: '#B4FF63',
                      }}
                    >
                      {section.number}
                    </span>

                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        letterSpacing: '2px',
                      }}
                    >
                      IMAGE PLACEHOLDER
                    </span>

                    <span style={{ fontSize: '13px' }}>
                      Screenshot to be added
                    </span>
                  </div>
                )}
              </div>

              <figcaption>
                <span>
                  {section.number} / {section.title}
                </span>
                <p>{section.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="case-section">
        <div className="case-section-label">
          <span>06 / TECHNOLOGIES</span>
          <span>TECH STACK</span>
        </div>

        <h2 className="case-section-heading">
          THE TOOLS
          <br />
          <span>BEHIND IT.</span>
        </h2>

        <div className="case-tech-grid">
          {[
            ['Python', 'Backend development'],
            ['FastAPI', 'Backend API'],
            ['ESP32', 'Hardware and ECG acquisition'],
            ['ONNX', 'Machine-learning inference'],
            ['HTTP', 'Hardware-to-backend communication'],
            ['HTML / CSS', 'Web interface'],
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

      {/* Development */}
      <section className="case-section case-challenges">
        <div className="case-section-label">
          <span>07 / DEVELOPMENT</span>
          <span>ENGINEERING CHALLENGES</span>
        </div>

        <h2 className="case-section-heading">
          BEYOND
          <br />
          <span>THE HARDWARE.</span>
        </h2>

        <div className="case-body case-challenge-body">
          <p>
            The project involves connecting hardware-based
            ECG acquisition with a backend application,
            requiring communication between different
            components of the system.
          </p>

          <p>
            Integrating machine-learning inference into
            the backend also introduces the challenge of
            processing ECG data and classifying individual
            heartbeats.
          </p>

          <p>
            Working on this project provides practical
            exposure to IoT systems, backend development
            and machine-learning integration.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="case-footer">
        <span className="case-footer-label">
          EXPLORE THE PROJECT
        </span>

        <h2>
          ENGINEERED
          <br />
          <span>WITH PURPOSE.</span>
        </h2>

        <a
          href="https://github.com/Subhajit-glitch/CardioTwinn"
          target="_blank"
          rel="noopener noreferrer"
          className="case-github-link"
        >
          VIEW GITHUB REPOSITORY ↗
        </a>

        <div className="case-footer-bottom">
          <Link to="/">← BACK TO PORTFOLIO</Link>
          <span>CARDIOTWINN / CASE STUDY</span>
        </div>
      </footer>
    </main>
  )
}

export default CardioTwinnDetails
