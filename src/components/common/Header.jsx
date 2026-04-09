function Header() {
  return (
    <header className="top-nav">
      <div className="top-nav__logo">PT</div>
      <nav className="top-nav__links" aria-label="Main navigation">
        <a className="top-nav__link top-nav__link--active" href="#home">
          Home
        </a>
        <a className="top-nav__link" href="#about">
          About Me
        </a>
        <a className="top-nav__link" href="#works">
          Works
        </a>
        <a className="top-nav__link" href="#contact">
          Contact Me
        </a>
        <a className="top-nav__cta" href="#contact">
          Contact Me
        </a>
      </nav>
    </header>
  )
}

export default Header
