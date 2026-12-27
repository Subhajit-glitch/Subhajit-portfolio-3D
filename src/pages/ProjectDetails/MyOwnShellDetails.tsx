
import { Link } from 'react-router-dom'

const screenshots = [
  {
    src: '/images/projects/my-own-shell/overview.webp',
    title: 'Terminal Overview',
    description: 'The shell running with basic commands and file operations.',
    number: '01',
  },
  {
    src: '/images/projects/my-own-shell/commands.webp',
    title: 'Command Execution',
    description: 'Executing commands and interacting with the operating system.',
    number: '02',
  },
  {
    src: '/images/projects/my-own-shell/execution.webp',
    title: 'Pipes & Redirection',
    description: 'Testing pipelines and standard input/output operations.',
    number: '03',
  },
]

function MyOwnShellDetails() {
  return (
    <main className="project-details-page">

      {/* Navigation */}
      <nav className="case-nav">
        <Link to="/" className="case-back-link">
          <span>←</span> BACK TO PORTFOLIO
        </Link>

        <span className="case-nav-label">
          PROJECT CASE STUDY / 02
        </span>
      </nav>

      {/* Hero */}
      <section className="case-hero">
        <div className="case-eyebrow">
          <span className="case-dot" />
          SOFTWARE ENGINEERING / JAVA
        </div>

        <h1>
          MY OWN
          <br />
          <span>SHELL.</span>
        </h1>

        <p className="case-hero-description">
          Building a command-line shell from scratch.
          Exploring how commands are interpreted, executed
          and connected through pipelines.
        </p>

        <div className="case-hero-meta">
          <div>
            <span>PROJECT TYPE</span>
            <strong>Command-Line Application</strong>
          </div>
          <div>
            <span>LANGUAGE</span>
            <strong>Java</strong>
          </div>
          <div>
            <span>FRAMEWORK</span>
            <strong>CodeCrafters Challenge</strong>
          </div>
          <div>
            <span>CORE CONCEPTS</span>
            <strong>Process Execution / I/O</strong>
          </div>
        </div>
      </section>

      {/* Main Screenshot */}
      <section className="case-cover">
        <div className="case-image-frame">
          <img
            src={screenshots[0].src}
            alt="My Own Shell running in a terminal"
          />
        </div>

        <span className="case-image-caption">
          FIG 01 — MY OWN SHELL TERMINAL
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
            BUILDING A SHELL
            <br />
            <span>FROM SCRATCH.</span>
          </h2>

          <div className="case-body">
            <p>
              My Own Shell is a Java-based command-line
              application developed as part of the
              CodeCrafters Build Your Own Shell challenge.
            </p>

            <p>
              It provides an environment for entering
              commands and interacting with the operating
              system through a custom command interpreter.
            </p>

            <p>
              The project explores command execution,
              process management, pipelines and file
              input/output operations.
            </p>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="case-section">
        <div className="case-section-label">
          <span>02 / CAPABILITIES</span>
          <span>CORE FEATURES</span>
        </div>

        <h2 className="case-section-heading">
          COMMANDS
          <br />
          <span>IN ACTION.</span>
        </h2>

        <div className="case-feature-grid">
          {[
            {
              number: '01',
              title: 'Built-in Commands',
              description:
                'Supports echo, pwd, cd and exit for basic shell operations.',
            },
            {
              number: '02',
              title: 'External Commands',
              description:
                'Executes external programs such as cat, tr and wc.',
            },
            {
              number: '03',
              title: 'Pipelines',
              description:
                'Connects command output to another command for chained execution.',
            },
            {
              number: '04',
              title: 'Output Redirection',
              description:
                'Supports writing output to files using > and appending with >>.',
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

      {/* Implementation Gallery */}
      <section className="case-section case-gallery">
        <div className="case-section-label">
          <span>03 / IMPLEMENTATION</span>
          <span>TERMINAL GALLERY</span>
        </div>

        <h2 className="case-section-heading">
          UNDER THE
          <br />
          <span>HOOD.</span>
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

      {/* Technology Stack */}
      <section className="case-section">
        <div className="case-section-label">
          <span>04 / TECHNOLOGIES</span>
          <span>TECH STACK</span>
        </div>

        <h2 className="case-section-heading">
          TOOLS &
          <br />
          <span>CONCEPTS.</span>
        </h2>

        <div className="case-tech-grid">
          {[
            ['Java', 'Core programming language'],
            ['OOP', 'Object-oriented programming'],
            ['Process Execution', 'Running external programs'],
            ['Command-Line Interface', 'Command interpretation'],
            ['Pipes', 'Connecting command streams'],
            ['File I/O', 'Output and append redirection'],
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

      {/* Learning */}
      <section className="case-section">
        <div className="case-section-label">
          <span>05 / DEVELOPMENT</span>
          <span>WHAT I LEARNED</span>
        </div>

        <h2 className="case-section-heading">
          BEYOND
          <br />
          <span>THE COMMAND LINE.</span>
        </h2>

        <div className="case-body case-challenge-body">
          <p>
            Developing this shell strengthened my understanding
            of Java, process management and how programs
            communicate with the operating system.
          </p>

          <p>
            Working with pipelines and file redirection gave
            me practical experience with standard input,
            standard output and command execution.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="case-footer">
        <span className="case-footer-label">
          EXPLORE THE SOURCE CODE
        </span>

        <h2>
          BUILT WITH
          <br />
          <span>CURIOSITY.</span>
        </h2>

        <a
          href="https://github.com/Subhajit-glitch/My-Own-Shell"
          target="_blank"
          rel="noopener noreferrer"
          className="case-github-link"
        >
          VIEW GITHUB REPOSITORY ↗
        </a>

        <div className="case-footer-bottom">
          <Link to="/">← BACK TO PORTFOLIO</Link>
          <span>MY OWN SHELL / CASE STUDY</span>
        </div>
      </footer>
    </main>
  )
}

export default MyOwnShellDetails
