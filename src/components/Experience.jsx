import Reveal from './Reveal'
import { experience } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience">
      <Reveal className="section-head">
        <h2>Experience</h2>
        <div className="accent-line" />
        <p>My journey across web application projects and growing frontend expertise.</p>
      </Reveal>

      <div className="timeline">
        {experience.map((job, i) => (
          <Reveal key={`${job.company}-${job.period}`} className="timeline-item" delay={i * 60}>
            <h3>
              {job.company}
              {job.current && <span className="badge-current">Current</span>}
            </h3>
            <div className="role">{job.role}</div>
            <div className="period">
              {job.period}
              {job.location && ` · ${job.location}`}
            </div>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
