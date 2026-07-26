import StatusTicker from './StatusTicker';

export default function Hero({ projectCount }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="eyebrow">Available for internships & junior roles</div>
        <h1>Ghoushenisha Begam J — building backend systems and the AI on top of them.</h1>
        <p className="role">
          B.Tech Information Technology student aiming to become a Java backend
          / full stack developer, with a growing focus on applied AI.
        </p>
        <div className="actions">
          <a className="btn btn-primary" href="#projects">View projects</a>
          <a className="btn btn-ghost" href="#contact">Get in touch</a>
        </div>
        <StatusTicker projectCount={projectCount} />
      </div>
    </section>
  );
}
