import { useEffect, useState } from "react";

export default function Dashboard({ token, userName }) {
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });

  useEffect(() => {
    fetch("http://localhost:3000/api/tasks/stats", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setStats)
      .catch(console.error);
  }, [token]);

  const percent = stats.total
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  return (
    <div className="dashboard">
      <h2>Welcome back, {userName}</h2>
      <div className="stat-grid">
        <div className="stat-card">Total<strong>{stats.total}</strong></div>
        <div className="stat-card">Done<strong>{stats.completed}</strong></div>
        <div className="stat-card">Pending<strong>{stats.pending}</strong></div>
      </div>
      <p className="dashboard-percent">{percent}% complete</p>
      <div className="bar"><div style={{ width: `${percent}%` }} /></div>
    </div>
  );
}