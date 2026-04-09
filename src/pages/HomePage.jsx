function HomePage() {
  return (
    <>
      <section className="hero section" id="home">
        <div className="hero__grid">
          <div className="hero__content">
            <p className="data-label">Established // 2024</p>
            <h1>
              HI HERE IS
              <br />
              CONAMMI
            </h1>
            <p className="hero__subtitle">
              Product Manager and AI enthusiast. Building digital products at the
              intersection of technical precision and human-centric design.
            </p>
            <a className="hero__button" href="#works">
              Explore Work <span aria-hidden="true">&gt;</span>
            </a>
          </div>
          <div className="hero__aside">
            <div className="hero__aside-line" />
            <p>Scroll to initialize system</p>
          </div>
        </div>
      </section>

      <section className="about section section--soft" id="about">
        <div className="section-title-wrap">
          <h2>About</h2>
        </div>
        <div className="about__content">
          <p className="about__lead">
            I build interfaces that bridge complex AI infrastructures and
            intuitive user experiences.
          </p>
          <div className="about__cards">
            <article className="about__card">
              <p className="data-label">Product Management</p>
              <p>
                Defining product roadmaps with data-driven precision, from early
                wireframes to global launch.
              </p>
            </article>
            <article className="about__card">
              <p className="data-label">AI Engineering</p>
              <p>
                Focused on LLM orchestration and turning algorithmic capabilities
                into practical business systems.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="works section" id="works">
        <div className="section-heading">
          <h2>Works</h2>
          <p className="data-label">Selected case studies // 03</p>
        </div>
        <div className="work-list">
          <article className="work-item">
            <p className="work-item__index">01</p>
            <h3>Kinetic Engine</h3>
            <p className="work-item__meta">AI Infrastructure</p>
            <p className="work-item__year">2024</p>
          </article>
          <article className="work-item">
            <p className="work-item__index">02</p>
            <h3>Void Interface</h3>
            <p className="work-item__meta">Web Platform</p>
            <p className="work-item__year">2023</p>
          </article>
          <article className="work-item">
            <p className="work-item__index">03</p>
            <h3>Neural Archive</h3>
            <p className="work-item__meta">Data Visualization</p>
            <p className="work-item__year">2023</p>
          </article>
        </div>
      </section>

      <section className="contact section" id="contact">
        <h2>Contact</h2>
        <div className="contact-grid">
          <article className="contact-card">
            <p className="data-label">Wechat</p>
            <p className="contact-card__value">CONAMMI_PM</p>
          </article>
          <article className="contact-card">
            <p className="data-label">Github</p>
            <p className="contact-card__value">@CONAMMI_CORE</p>
          </article>
          <article className="contact-card">
            <p className="data-label">Xiaohongshu</p>
            <p className="contact-card__value">PM_TECH_LIFE</p>
          </article>
        </div>
        <div className="contact-banner">
          <div>
            <h3>Ready to Connect?</h3>
            <p>Available for strategic partnerships and technical consulting.</p>
          </div>
          <a className="contact-banner__cta" href="mailto:contact@conammi.me">
            Send Transmission
          </a>
        </div>
      </section>
    </>
  )
}

export default HomePage
