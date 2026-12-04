import Reveal from './Reveal'
import { skillGroups } from '../data/profile'

export default function Skills() {
  return (
    <section id="skills">
      <Reveal className="section-head">
        <h2>Skills &amp; tools</h2>
        <div className="accent-line" />
        <p>The technologies and practices I use every day.</p>
      </Reveal>

      <div className="skills-grid">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} className="skill-card" delay={(i % 3) * 80}>
            <h3>{group.title}</h3>
            <div className="chips">
              {group.items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
