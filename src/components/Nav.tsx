export default function Nav() {
  return (
    <nav>
      <a href="#" className="nl">
        <span className="acg">ACG</span>
        <span className="pipe">|</span>
        <span>MENA</span>
      </a>
      <ul className="nav-links">
        <li><a href="#work">Work</a></li>
        <li><a href="#method">Method</a></li>
        <li><a href="#team">Team</a></li>
        <li><a href="#offices">Offices</a></li>
      </ul>
      <a href="#close" className="nav-cta">Get in touch</a>
    </nav>
  );
}
