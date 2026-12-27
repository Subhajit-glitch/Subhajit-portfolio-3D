
import { Link } from 'react-router-dom'

function FlappyBirdDetails() {
  return (
    <main className="project-details-page">

      {/* Navigation */}
      <nav className="case-nav">
        <Link to="/" className="case-back-link">
          ← BACK TO PORTFOLIO
        </Link>
        <span className="case-nav-label">
          PROJECT CASE STUDY / 01
        </span>
      </nav>

      {/* Hero */}
      <section className="case-hero">
        <div className="case-eyebrow">
          <span className="case-dot" />
          WEB GAME / JAVASCRIPT
        </div>

        <h1>
          FLAPPY
          <br />
          <span>BIRD.</span>
        </h1>

        <p className="case-hero-description">
          A browser-based arcade game inspired by the
          classic Flappy Bird experience. Simple controls,
          precise timing and challenging gameplay.
        </p>

        <div className="case-hero-meta">
          <div>
            <span>PROJECT TYPE</span>
            <strong>Browser Game</strong>
          </div>
          <div>
            <span>LANGUAGES</span>
            <strong>HTML / CSS / JS</strong>
          </div>
          <div>
            <span>RENDERING</span>
            <strong>HTML DOM + CSS</strong>
          </div>
          <div>
            <span>BEST SCORE</span>
            <strong>Session-only</strong>
          </div>
        </div>
      </section>

      {/* Main gameplay screenshot */}
      <section className="case-cover">
        <div className="case-image-frame">
          <img
            src="/images/projects/flappy-bird/gameplay.webp"
            alt="Flappy Bird gameplay with bird and pipes"
          />
        </div>
        <span className="case-image-caption">
          FIG 01 — LIVE GAMEPLAY
        </span>
      </section>

      {/* Overview */}
      <section className="case-section">
        <div className="case-section-label">
          <span>01 / OVERVIEW</span>
          <span>THE PROJECT</span>
        </div>

        <div className="case-overview-grid">
          <h2>
            SIMPLE
            <br />
            TO PLAY.
            <br />
            <span>HARD TO MASTER.</span>
          </h2>

          <div className="case-body">
            <p>
              Flappy Bird is a browser-based arcade game
              developed using HTML, CSS and JavaScript.
              The player controls a bird and navigates it
              through a series of obstacles.
            </p>

            <p>
              The game focuses on timing, movement and
              collision avoidance. Players must keep the
              bird airborne while passing through gaps
              between pipes.
            </p>

            <p>
              The project recreates the core gameplay
              experience with a custom web interface,
              interactive controls and score tracking.
            </p>
          </div>
        </div>
      </section>

      {/* Game states */}
      <section className="case-section">
        <div className="case-section-label">
          <span>02 / GAMEPLAY</span>
          <span>GAME STATES</span>
        </div>

        <h2 className="case-section-heading">
          THREE STATES.
          <br />
          <span>ONE CHALLENGE.</span>
        </h2>

        <div className="case-gallery-grid">

          <figure className="case-gallery-item">
            <div className="case-gallery-image">
              <img
                src="/images/projects/flappy-bird/overview.webp"
                alt="Flappy Bird start screen"
                loading="lazy"
              />
            </div>
            <figcaption>
              <span>01 / START SCREEN</span>
              <p>
                The initial screen introduces the game and
                provides the Play action.
              </p>
            </figcaption>
          </figure>

          <figure className="case-gallery-item">
            <div className="case-gallery-image">
              <img
                src="/images/projects/flappy-bird/gameplay.webp"
                alt="Flappy Bird active gameplay"
                loading="lazy"
              />
            </div>
            <figcaption>
              <span>02 / PLAYING</span>
              <p>
                Control the bird and navigate through
                incoming pipes.
              </p>
            </figcaption>
          </figure>

          <figure className="case-gallery-item">
            <div className="case-gallery-image">
              <img
                src="/images/projects/flappy-bird/game-over.webp"
                alt="Flappy Bird game over screen"
                loading="lazy"
              />
            </div>
            <figcaption>
              <span>03 / GAME OVER</span>
              <p>
                Displays the final score, session best
                and retry action.
              </p>
            </figcaption>
          </figure>

        </div>
      </section>

      {/* Mechanics */}
      <section className="case-section">
        <div className="case-section-label">
          <span>03 / MECHANICS</span>
          <span>CORE GAMEPLAY</span>
        </div>

        <h2 className="case-section-heading">
          EVERY MOVE
          <br />
          <span>COUNTS.</span>
        </h2>

        <div className="case-feature-grid">
          {[
            {
              number: '01',
              title: 'Bird Control',
              description:
                'Player input controls the bird movement during gameplay.',
            },
            {
              number: '02',
              title: 'Obstacle Navigation',
              description:
                'Navigate through gaps between the incoming pipes.',
            },
            {
              number: '03',
              title: 'Collision Handling',
              description:
                'Collisions determine when an active game ends.',
            },
            {
              number: '04',
              title: 'Score Tracking',
              description:
                'Track the score as the player progresses through the game.',
            },
            {
              number: '05',
              title: 'Session Best',
              description:
                'Keep track of the best score during the current session.',
            },
            {
              number: '06',
              title: 'Retry System',
              description:
                'Restart the game after a Game Over state.',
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

      {/* Technical implementation */}
      <section className="case-section">
        <div className="case-section-label">
          <span>04 / IMPLEMENTATION</span>
          <span>TECHNICAL APPROACH</span>
        </div>

        <h2 className="case-section-heading">
          BUILT FOR
          <br />
          <span>THE BROWSER.</span>
        </h2>

        <div className="case-tech-grid">
          {[
            ['HTML', 'Game structure and interface elements'],
            ['CSS', 'Visual styling and game presentation'],
            ['JavaScript', 'Gameplay logic and interaction'],
            ['DOM', 'Rendering and updating interface elements'],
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

      {/* Development learnings */}
      <section className="case-section">
        <div className="case-section-label">
          <span>05 / LEARNINGS</span>
          <span>WHAT I EXPLORED</span>
        </div>

        <h2 className="case-section-heading">
          LEARNING
          <br />
          <span>THROUGH PLAY.</span>
        </h2>

        <div className="case-body case-challenge-body">
          <p>
            This project provided practical experience
            with JavaScript-driven game interactions and
            browser-based rendering.
          </p>

          <p>
            It also brought together user input, game
            states, obstacle navigation, collision handling
            and score management in one interactive project.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="case-footer">
        <span className="case-footer-label">
          SMALL GAME. BIG LEARNING.
        </span>

        <h2>
          KEEP
          <br />
          <span>PLAYING.</span>
        </h2>

        <a
          href="https://github.com/Subhajit-glitch/flappy-bird"
          target="_blank"
          rel="noopener noreferrer"
          className="case-github-link"
        >
          VIEW GITHUB REPOSITORY ↗
        </a>

        <div className="case-footer-bottom">
          <Link to="/">← BACK TO PORTFOLIO</Link>
          <span>FLAPPY BIRD / CASE STUDY</span>
        </div>
      </footer>

    </main>
  )
}

export default FlappyBirdDetails
