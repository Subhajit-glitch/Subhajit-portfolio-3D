
import { Link } from 'react-router-dom'
import type { Project } from '../../data/projects'

interface ProjectCardProps {
  project: Project
}

const projectRoutes: Record<string, string> = {
  '01': 'flappy-bird',
  '02': 'my-own-shell',
  '03': 'cardio-twinn',
  '04': 'ai-foley-studio',
}

function ProjectCard({ project }: ProjectCardProps) {
  const projectSlug = projectRoutes[project.number]

  return (
    <article
      className={`project-card project-card-${project.number}`}
      aria-labelledby={`project-title-${project.number}`}
    >
      <div className="project-card-top">
        <span className="project-number">
          {project.number} / PROJECT
        </span>

        <span className="project-category">
          {project.category}
        </span>
      </div>

      <div className="project-card-content">
        <div className="project-info">
          <h3 id={`project-title-${project.number}`}>
            <Link
              to={`/projects/${projectSlug}`}
              className="project-title-link"
            >
              {project.title}
            </Link>
          </h3>

          <p className="project-description">
            {project.description}
          </p>

          <div
            className="project-technologies"
            aria-label="Technologies used"
          >
            {project.technologies.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}
          </div>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
            aria-label={`View ${project.title} source code on GitHub`}
          >
            VIEW SOURCE <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div
          className={`project-preview project-preview-${project.number}`}
          aria-hidden="true"
        >
          <span className="preview-number">
            {project.number}
          </span>

          <div className="preview-content">
            <span className="preview-label">
              FEATURED PROJECT
            </span>

            <h4>{project.title}</h4>

            <span className="preview-category">
              {project.category}
            </span>
          </div>

          <span className="preview-corner">
            ↗
          </span>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
