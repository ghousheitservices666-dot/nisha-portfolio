import { useEffect, useState } from 'react';
import { api } from '../api';

// This is the piece that actually proves the stack is wired together end to
// end: it pings the Express API, which queries MySQL, and renders a live
// count instead of hard-coded numbers.
export default function StatusTicker({ projectCount }) {
  const [health, setHealth] = useState({ state: 'loading' });

  useEffect(() => {
    api
      .getHealth()
      .then((data) => setHealth({ state: 'ok', timestamp: data.timestamp }))
      .catch(() => setHealth({ state: 'error' }));
  }, []);

  return (
    <div className="status-ticker">
      <span>
        <span className={`dot ${health.state === 'ok' ? 'ok' : 'err'}`} />
        API: <strong>{health.state === 'ok' ? 'online' : health.state === 'loading' ? 'checking…' : 'offline'}</strong>
      </span>
      <span>
        DB-backed projects: <strong>{projectCount ?? '—'}</strong>
      </span>
      <span>
        Stack: <strong>React · Express · MySQL</strong>
      </span>
    </div>
  );
}
