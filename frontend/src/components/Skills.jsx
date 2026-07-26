import { useEffect, useState } from 'react';
import { api } from '../api';

export default function Skills() {
  const [groups, setGroups] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getSkills().then(setGroups).catch((err) => setError(err.message));
  }, []);

  return (
    <section id="skills" style={{ background: 'var(--surface)' }}>
      <div className="container">
        <div className="eyebrow">Skills</div>
        <h2 style={{ fontSize: '1.9rem', marginBottom: 32 }}>What I work with</h2>

        {error && <p style={{ color: 'var(--muted)' }}>Couldn't load skills from the API ({error}).</p>}
        {!groups && !error && <p style={{ color: 'var(--muted)' }}>Loading skills…</p>}

        {groups && (
          <div className="skills-groups">
            {Object.entries(groups).map(([category, skills]) => (
              <div key={category}>
                <div className="skill-group-name">{category}</div>
                <div className="skill-pills">
                  {skills.map((s) => (
                    <div className="skill-pill" key={s.id}>
                      {s.name}
                      <span className="bar" style={{ '--pct': `${s.proficiency * 20}%` }} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
