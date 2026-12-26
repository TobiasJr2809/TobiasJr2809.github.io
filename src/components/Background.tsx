import { background } from '../content.ts'

export function Background() {
  return (
    <section id="trayectoria" className="section">
      <div className="container stack">
        <h2>Trayectoria</h2>
        <div className="columns">
          {background.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul className="background-list">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}</strong>
                    <span>{item.detail}</span>
                    {'note' in item && <p>{item.note}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
