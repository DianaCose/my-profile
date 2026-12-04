import Reveal from './Reveal'
import { education, certifications, languages } from '../data/profile'

export default function Education() {
  return (
    <section id="education">
      <Reveal className="section-head">
        <h2>Education, certifications &amp; languages</h2>
        <div className="accent-line" />
        <p>Formal education, technical credentials, and the languages I speak.</p>
      </Reveal>

      <div className="edu-grid">
        {education.map((edu) => (
          <Reveal key={edu.title} className="edu-card">
            <h3>{edu.title}</h3>
            <div className="edu-subtitle">{edu.subtitle}</div>
            <div className="edu-period">{edu.period}</div>
            <p>{edu.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="edu-card edu-langs">
        <h3>Certifications</h3>
        {certifications.map((cert) => (
          <div className="cert-row" key={cert.title}>
            <div>
              <div className="cert-title">{cert.title}</div>
              <div className="cert-issuer">{cert.issuer}</div>
            </div>
            <div className="cert-period">{cert.period}</div>
          </div>
        ))}
      </Reveal>

      <Reveal className="edu-card edu-langs">
        <h3>Languages</h3>
        {languages.map((lang) => (
          <div className="lang-row" key={lang.name}>
            <span className="lang-name">{lang.name}</span>
            <div className="lang-track">
              <div className="lang-fill" style={{ width: `${lang.percent}%` }} />
            </div>
            <span className="lang-level">{lang.level}</span>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
