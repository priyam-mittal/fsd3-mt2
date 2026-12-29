import { useEffect, useState } from 'react';
import { getDashboard } from '../services/dashboard.service';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboard().then(setStats).catch((err) => setError(err.message));
  }, []);

  return (
    <main className="page">
      <div className="page-heading">
        <div><p className="eyebrow">Campus portal</p><h1>Lost & Found Dashboard</h1></div>
      </div>
      {error && <div className="alert error">{error}</div>}
      {stats && (
        <div className="stats-grid">
          <article className="stat-card"><span>Total Reports</span><strong>{stats.total}</strong></article>
          <article className="stat-card lost"><span>Lost Items</span><strong>{stats.lost}</strong></article>
          <article className="stat-card found"><span>Found Items</span><strong>{stats.found}</strong></article>
          <article className="stat-card open"><span>Open Reports</span><strong>{stats.open}</strong></article>
          <article className="stat-card returned"><span>Returned Items</span><strong>{stats.returned}</strong></article>
        </div>
      )}
    </main>
  );
}

export default Dashboard;
