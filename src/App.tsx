
import { useRef } from 'react'
import { Routes, Route } from 'react-router-dom'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

import './sections/Hero/Hero.css'

import Navbar from './components/layout/Navbar'
import About from './sections/About/About'
import TechMarquee from './components/common/TechMarquee'
import Education from './sections/Education/Education'
import Skills from './sections/Skills/Skills'
import Experience from './sections/Experience/Experience'
import Projects from './sections/Projects/Projects'
import Achievements from './sections/Achievements/Achievements'
import Contact from './sections/Contact/Contact'

import ProjectDetails from './pages/ProjectDetails/ProjectDetails'
import NotFound from './pages/NotFound/NotFound'

gsap.registerPlugin(useGSAP)

function HomePage() {
  const heroRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const intro = gsap.timeline({
          defaults: {
            ease: 'power4.out',
          },
        })

        intro
          .from('.hero-topline', {
            y: -20,
            opacity: 0,
            duration: 0.7,
          })
          .from(
            '.hero-title-line',
            {
              y: 100,
              opacity: 0,
              duration: 1.1,
              stagger: 0.16,
            },
            '-=0.3'
          )
          .from(
            '.hero-avatar',
            {
              y: 90,
              opacity: 0,
              scale: 0.9,
              duration: 1.2,
            },
            '-=0.75'
          )
          .from(
            '.hero-bottom > *',
            {
              y: 30,
              opacity: 0,
              duration: 0.8,
              stagger: 0.15,
            },
            '-=0.55'
          )

        // Subtle continuous avatar movement.
        gsap.to('.hero-avatar', {
          y: -12,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })

        // Small ambient rotation.
        gsap.to('.hero-orbit', {
          rotation: 360,
          duration: 35,
          repeat: -1,
          ease: 'none',
        })
      })

      return () => mm.revert()
    },
    { scope: heroRef }
  )

  return (
    <main className="portfolio" id="home">
      <Navbar />

      {/* Hero Section */}
      <section
        className="hero"
        id="hero"
        ref={heroRef}
      >
        <div className="hero-background-grid" />

        <div className="hero-topline">
          <span>PORTFOLIO / 2026</span>
          <span>CREATIVE DEVELOPER & SOFTWARE ENGINEER</span>
          <span>INDIA / IN</span>
        </div>

        <div className="hero-main">
          <div className="hero-title">
            <div className="hero-title-line">
              HI, I'M
            </div>

            <div className="hero-title-line hero-title-name">
              SUBHAJIT<span>.</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-orbit" />

            <div className="hero-visual-label hero-label-top">
              <span>01 / CREATIVE MIND</span>
            </div>

            <img
              src="/images/avatar.png"
              alt="3D cartoon avatar of Subhajit"
              className="hero-avatar"
            />

            <div className="hero-visual-label hero-label-bottom">
              <span>BUILDING DIGITAL EXPERIENCES</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-intro">
            <span className="hero-intro-label">
              A LITTLE ABOUT ME
            </span>

            <p>
              I build digital experiences through code,
              creativity and technology. Always learning,
              always building something new.
            </p>

            <a href="#about" className="hero-about-link">
              MORE ABOUT ME <span>↗</span>
            </a>
          </div>

          <div className="hero-actions">
            <a
              href="#projects"
              className="hero-primary-action"
            >
              EXPLORE MY WORK
              <span>↗</span>
            </a>

            <a
              href="#contact"
              className="hero-secondary-action"
            >
              LET'S CONNECT
              <span>↗</span>
            </a>

            <a
              href="/resume.pdf"
              download="Subhajit_Das_Resume.pdf"
              className="hero-resume-action"
            >
              DOWNLOAD RESUME ↓
            </a>
          </div>
        </div>

        <div className="hero-side-note">
          <span>DESIGN</span>
          <span>DEVELOP</span>
          <span>INNOVATE</span>
        </div>
      </section>

      {/* Homepage Sections */}
      <TechMarquee />

      <About />

      <Education />

      <Skills />

      <Experience />

      <Projects />

      <Achievements />

      <Contact />
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route
        path="/projects/:projectSlug"
        element={<ProjectDetails />}
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
