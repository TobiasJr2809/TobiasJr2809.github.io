import { method } from '../content.ts'

export function Method() {
  return (
    <section id="ia" className="section method">
      <div className="container stack">
        <h2>La IA hace parte de mi método de trabajo</h2>
        <ul className="columns">
          {method.steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ul>
        <p>{method.certificate}</p>
      </div>
    </section>
  )
}
