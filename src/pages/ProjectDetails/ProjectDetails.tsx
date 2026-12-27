
import { Link, useParams } from 'react-router-dom'
import AIFoleyDetails from './AIFoleyDetails'
import FlappyBirdDetails from './FlappyBirdDetails'
import MyOwnShellDetails from './MyOwnShellDetails'
import './ProjectDetails.css'
import CardioTwinnDetails from './CardioTwinnDetails'

function ProjectDetails() {
  const { projectSlug } = useParams()
    console.log('Current project slug:', projectSlug)
  if (projectSlug === 'ai-foley-studio') {
    return <AIFoleyDetails />
  }

  if (projectSlug === 'flappy-bird') {
    return <FlappyBirdDetails />
  }

  if (projectSlug === 'my-own-shell') {
    return <MyOwnShellDetails />
  }

  if (projectSlug === 'cardio-twinn') {
    return <CardioTwinnDetails />
  }

  return (
    <main className="project-details-page">
      <nav className="case-nav">
        <Link to="/" className="case-back-link">
          ← BACK TO PORTFOLIO
        </Link>

        <span className="case-nav-label">
          PROJECT CASE STUDY
        </span>
      </nav>

      <h1 className="case-not-found">
        PROJECT NOT FOUND.
      </h1>
    </main>
  )
}

export default ProjectDetails
