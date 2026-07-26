import { useEffect, useState } from 'react';
import { api } from '../api';

export default function Projects({ onLoaded }) {
  const [projects, setProjects] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .getProjects()
      .then((data) => {
        setProjects(data);
        onLoaded?.(data.length);
      })
      .catch((err) => setError(err.message));
  }, [onLoaded]);

  return (
    <section id="projects">
      <div className="container">
        <div className="eyebrow">Projects</div>
        <h2 style={{ fontSize: '1.9rem', marginBottom: 32 }}>Things I've built</h2>

        {error && <p style={{ color: 'var(--muted)' }}>Couldn't load projects from the API ({error}).</p>}
        {!projects && !error && <p style={{ color: 'var(--muted)' }}>Loading projects…</p>}

        {projects && (
          <div className="projects-grid">
            {projects.map((p, i) => (
              <div className="project-card" key={p.id}>
                <div className="index">{String(i + 1).padStart(2, '0')}</div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <div className="stack">
                  {p.tech_stack.split(',').map((t) => (
                    <span key={t}>{t.trim()}</span>
                  ))}
                </div>
                <div className="links">
                  {p.repo_url && <a href={p.repo_url} target="_blank" rel="noreferrer">Repo →</a>}
                  {p.live_url && <a href={p.live_url} target="_blank" rel="noreferrer">Live →</a>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
