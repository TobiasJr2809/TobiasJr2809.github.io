import { hero } from '../content.ts'

export function Hero() {
  return (
    <section className="hero container">
      <h1>{hero.title}</h1>
      <p className="hero-greeting">{hero.greeting}</p>
      <div className="buttons">
        <a className="button button-primary" href="#proyectos">
          Ver proyectos
        </a>
        <a className="button" href="#contacto">
          Contactarme
        </a>
      </div>
    </section>
  )
}
