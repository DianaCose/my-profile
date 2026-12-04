export default function Nav() {
  const links = ['About', 'Experience', 'Skills', 'Education', 'Contact']

  return (
    <nav>
      <div className="nav-inner">
        <a className="logo" href="#top">
          Diana<span>.</span>Dascalescu
        </a>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`}>{link}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
