const stats = [
  ['Focus', 'React · Next.js · TypeScript'],
  ['Based in', 'Iași, Romania'],
  ['Testing', 'Cypress · Jest'],
  ['Teamwork', 'Agile / Scrum'],
  ['Cloud', 'AWS · Google Cloud'],
]

export default function Hero() {
  return (
    <header id="top" className="hero">
      <div>
        <span className="eyebrow">Senior Frontend Developer · React Specialist</span>
        <h1>
          Hi, I'm <em>Diana Dascalescu</em> — I build fast, beautiful web apps.
        </h1>
        <p className="hero-sub">
          I craft responsive, user-centered interfaces with React and TypeScript —
          from SaaS platforms to enterprise applications. Clean code, reusable
          components, and performance in mind.
        </p>
        <div className="cta-row">
          <a className="btn btn-primary" href="#contact">
            Let's talk
          </a>
          <a className="btn btn-ghost" href="#experience">
            View experience
          </a>
        </div>
      </div>

      <div className="hero-card">
        <h3>Quick facts</h3>
        {stats.map(([label, value]) => (
          <div className="stat" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </header>
  )
}
