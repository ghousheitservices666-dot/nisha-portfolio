export default function About() {
  return (
    <section id="about">
      <div className="container about-grid">
        <div>
          <div className="eyebrow">About</div>
          <h2 style={{ fontSize: '1.9rem', marginBottom: 18 }}>
            Learning to build the full path from a request to a database row and back.
          </h2>
          <p>
            I'm currently learning Spring Boot, REST API design, cloud deployment,
            and how to fold AI features into ordinary applications. This site
            itself is a small example: the sections below aren't hard-coded —
            they're served from a MySQL database through an Express API.
          </p>
          <p>
            I like projects that combine a working backend with something people
            can actually see and use, which is why my recent work spans a
            detection system, a scam-flagging tool, and this site.
          </p>
        </div>
        <div className="about-facts">
          <div>
            <div className="fact-label">Focus</div>
            <div className="fact-value">Java backend & full stack development</div>
          </div>
          <div>
            <div className="fact-label">Currently learning</div>
            <div className="fact-value">Spring Boot, REST APIs, cloud deployment, AI integration</div>
          </div>
          <div>
            <div className="fact-label">Based in</div>
            <div className="fact-value">Tamil Nadu, India</div>
          </div>
        </div>
      </div>
    </section>
  );
}
