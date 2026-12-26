import { projects, type Project } from '../content.ts'

export function Projects() {
  return (
    <section id="proyectos" className="section projects">
      <div className="container projects-list">
        <div className="section-intro">
          <h2>Proyectos con un propósito</h2>
          <p>Los tres están publicados y los puedes probar.</p>
        </div>
        {projects.map((project) => (
          <ProjectItem key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}

function ProjectItem({ project }: { project: Project }) {
  const { name, image, description, highlight, tech, links } = project
  return (
    <article className="project">
      <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
      <div className="project-body">
        <h3>{name}</h3>
        <p>{description}</p>
        <div className="project-highlight">
          <h4>{highlight.title}</h4>
          <p>{highlight.text}</p>
        </div>
        <p className="project-tech">{tech}</p>
        <div className="buttons">
          {links.map((link, index) => (
            <a
              key={link.url}
              className={index === 0 ? 'button button-primary' : 'button'}
              href={link.url}
              aria-label={`${link.label}: ${name}`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}
