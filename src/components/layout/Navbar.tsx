
import './Navbar.css'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import type { MouseEvent } from 'react'

const navigation = [
  { label: 'HOME', href: '#hero' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'ACHIEVEMENTS', href: '#achievements' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault()
    setMenuOpen(false)

    const target = document.querySelector(href)

    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }

  return (
    <header className="navbar">
      <a
        href="#hero"
        className="navbar-logo"
        onClick={(event) => handleNavigation(event, '#hero')}
      >
        SD<span>®</span>
      </a>

      <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>
        {navigation.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={(event) =>
              handleNavigation(event, item.href)
            }
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="navbar-right">
        <span className="availability">
          <span className="availability-dot" />
          AVAILABLE FOR OPPORTUNITIES
        </span>

        <a
          href="#contact"
          className="navbar-contact"
          onClick={(event) => handleNavigation(event, '#contact')}
        >
          LET'S TALK <ArrowUpRight size={15} />
        </a>
      </div>

      <button
        type="button"
        className="navbar-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  )
}

export default Navbar
