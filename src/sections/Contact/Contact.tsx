
import { useRef } from 'react'
import {
  ArrowUpRight,
  Code,
  Briefcase,
  Mail,
  ArrowUp,
} from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import './Contact.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heading = sectionRef.current?.querySelector(
          '.contact-content h2'
        )

        if (heading) {
          gsap.from(heading, {
            y: 55,
            opacity: 0,
            duration: 1.1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 85%',
              once: true,
            },
          })
        }

        gsap.from(
          '.contact-eyebrow, .contact-description, .contact-email, .contact-socials',
          {
            y: 35,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.contact-content',
              start: 'top 75%',
              once: true,
            },
          }
        )

        gsap.from('.site-footer-top, .site-footer-bottom', {
          y: 25,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.site-footer',
            start: 'top 90%',
            once: true,
          },
        })

        gsap.to('.contact-dot', {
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
      className="contact section-padding"
      id="contact"
      ref={sectionRef}
    >
      <div className="contact-content">
        <div className="contact-eyebrow">
          <span className="contact-dot" />
          HAVE A PROJECT IN MIND?
        </div>

        <h2>
          LET'S BUILD
          <br />
          <span>SOMETHING.</span>
        </h2>

        <p className="contact-description">
          Interested in working together, discussing an idea
          or exploring an opportunity? Let's connect.
        </p>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=dsubhajit857@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-email"
        >
          <Mail size={20} />
          GET IN TOUCH
          <ArrowUpRight size={20} />
        </a>

        <div className="contact-socials">
          <span>FIND ME ONLINE</span>

          <div>
            <a
              href="https://github.com/Subhajit-glitch"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code size={20} />
              GITHUB
              <ArrowUpRight size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/subhajit-das-538002317/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Briefcase size={20} />
              LINKEDIN
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Dedicated Website Footer */}

      <footer className="site-footer">
        <div className="site-footer-top">
          <a href="#hero" className="footer-logo" aria-label="Back to home">
            SD<span>.</span>
          </a>

          <span className="footer-location">
            DESIGNED & DEVELOPED IN INDIA
          </span>

          <a href="#hero" className="footer-back-top">
            BACK TO TOP <ArrowUp size={15} />
          </a>
        </div>

        <div className="footer-main">
          <div className="footer-statement">
            <h3>
              BUILDING IDEAS.
              <br />
              <span>WRITING CODE.</span>
            </h3>

            <p>
              Software developer exploring technology,
              creativity and intelligent systems.
            </p>
          </div>

          <div className="footer-navigation">
            <span className="footer-label">EXPLORE</span>

            <a href="#about">ABOUT</a>
            <a href="#education">EDUCATION</a>
            <a href="#skills">SKILLS</a>
            <a href="#experience">EXPERIENCE</a>
            <a href="#projects">PROJECTS</a>
          </div>

          <div className="footer-connect">
            <span className="footer-label">CONNECT</span>

            <a
              href="https://github.com/Subhajit-glitch"
              target="_blank"
              rel="noopener noreferrer"
            >
              GITHUB <ArrowUpRight size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/subhajit-das-538002317/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LINKEDIN <ArrowUpRight size={14} />
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=dsubhajit857@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              EMAIL <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="site-footer-bottom">
          <span>© {new Date().getFullYear()} SUBHAJIT DAS</span>
          <span>MADE WITH CREATIVITY & CODE.</span>
          <span>ALL RIGHTS RESERVED.</span>
        </div>
      </footer>
    </section>
  )
}

export default Contact
