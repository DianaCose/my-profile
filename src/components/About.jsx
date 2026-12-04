import Reveal from './Reveal'
import { principles } from '../data/profile'

const summary =
  'Frontend developer experienced in building scalable web applications with React, TypeScript, JavaScript and Next.js. ' +
  'Previously owned frontend delivery for consumer-facing features, including real-time interactions, reusable UI ' +
  'components and REST API integrations. Comfortable working with Redux Toolkit, Ant Design, testing tools and ' +
  'Agile teams. I combine product thinking, clean code and cross-functional collaboration to deliver accessible, ' +
  'maintainable user experiences.'

export default function About() {
  return (
    <section id="about">
      <Reveal className="section-head">
        <h2>About me</h2>
        <div className="accent-line" />
      </Reveal>
      <Reveal className="about-summary">
        <p>{summary}</p>
      </Reveal>
      <div className="principles">
        {principles.map((p, i) => (
          <Reveal key={p.title} className="principle" delay={i * 80}>
            <h4>{p.title}</h4>
            <p>{p.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
