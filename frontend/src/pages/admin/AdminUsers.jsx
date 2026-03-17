import React, { useState } from 'react';

const USERS = [
  { id: 1, name: 'Alex Carter', email: 'alex@edusense.ai', role: 'student', class: '10A', drift: 0.78, status: 'active', joined: '2024-09-01' },
  { id: 2, name: 'Sarah Lee', email: 'sarah@edusense.ai', role: 'student', class: '9A', drift: 0.45, status: 'active', joined: '2024-09-01' },
  { id: 3, name: 'Mike Thompson', email: 'mike@edusense.ai', role: 'student', class: '11A', drift: 0.82, status: 'flagged', joined: '2024-09-01' },
  { id: 4, name: 'Priya Patel', email: 'priya@edusense.ai', role: 'student', class: '10B', drift: 0.23, status: 'active', joined: '2024-09-01' },
  { id: 5, name: 'Ms. Johnson', email: 'teacher@edusense.ai', role: 'teacher', class: '10A', drift: null, status: 'active', joined: '2023-06-15' },
  { id: 6, name: 'Mr. Garcia', email: 'garcia@edusense.ai', role: 'teacher', class: '10B', drift: null, status: 'active', joined: '2023-06-15' },
  { id: 7, name: 'Super Admin', email: 'admin@edusense.ai', role: 'admin', class: '-', drift: null, status: 'active', joined: '2023-01-01' },
];

const scoreColor = (s) => s > 0.7 ? '#ef4444' : s > 0.5 ? '#f59e0b' : s > 0.3 ? '#06b6d4' : '#10b981';
const roleBadge = { admin: 'badge-purple', teacher: 'badge-blue', student: 'badge-green' };

export default function AdminUsers() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showUpload, setShowUpload] = useState(false);

  const filtered = USERS.filter(u => {
    const matchRole = filter === 'all' || u.role === filter;
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    return matchRole && matchSearch;
  });

  return (
    <div className="animate-fadeIn">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9' }}>Users</h1>
          <p style={{ color: '#64748b' }}>Manage all platform users</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-secondary" onClick={() => setShowUpload(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Bulk Upload CSV
          </button>
          <button className="btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add User
          </button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input className="input-field" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 280 }} />
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['all', 'admin', 'teacher', 'student'].map(r => (
              <button key={r} onClick={() => setFilter(r)} style={{ padding: '0.45rem 0.9rem', borderRadius: 6, border: `1px solid ${filter === r ? '#6366f1' : 'var(--border)'}`, background: filter === r ? 'rgba(99,102,241,0.15)' : 'transparent', color: filter === r ? '#818cf8' : '#64748b', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, textTransform: 'capitalize', transition: 'all 0.2s' }}>
                {r}
              </button>
            ))}
          </div>
          <span style={{ color: '#64748b', fontSize: '0.85rem', marginLeft: 'auto' }}>{filtered.length} users</span>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>User</th><th>Role</th><th>Class</th><th>Drift Score</th><th>Status</th><th>Joined</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: 34, height: 34, borderRadius: 8, background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: '#818cf8' }}>
                      {u.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#e2e8f0' }}>{u.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{u.email}</div>
                    </div>
                  </div>
                </td>
                <td><span className={`badge ${roleBadge[u.role]}`} style={{ textTransform: 'capitalize' }}>{u.role}</span></td>
                <td style={{ color: '#94a3b8' }}>{u.class}</td>
                <td>
                  {u.drift != null ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div className="drift-bar" style={{ width: 60 }}>
                        <div className="drift-bar-fill" style={{ width: `${u.drift * 100}%`, background: scoreColor(u.drift) }} />
                      </div>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: scoreColor(u.drift) }}>{u.drift.toFixed(2)}</span>
                    </div>
                  ) : <span style={{ color: '#334155' }}>—</span>}
                </td>
                <td>
                  <span className={`badge ${u.status === 'flagged' ? 'badge-red' : 'badge-green'}`}>{u.status}</span>
                </td>
                <td style={{ color: '#64748b', fontSize: '0.8rem' }}>{u.joined}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 6, padding: '0.3rem 0.6rem', color: '#818cf8', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600, transition: 'all 0.2s' }}>Edit</button>
                    <button style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 6, padding: '0.3rem 0.6rem', color: '#fca5a5', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600, transition: 'all 0.2s' }}>Remove</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showUpload && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="card animate-fadeIn" style={{ width: 420 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontWeight: 700, color: '#f1f5f9', fontSize: '1.1rem' }}>Bulk Student Upload</h2>
              <button onClick={() => setShowUpload(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ border: '2px dashed rgba(99,102,241,0.4)', borderRadius: 12, padding: '2rem', textAlign: 'center', background: 'rgba(99,102,241,0.04)', marginBottom: '1rem' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.5" style={{ margin: '0 auto 1rem' }}><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Drop your CSV file here or</p>
              <button className="btn-primary" style={{ marginTop: '0.75rem', fontSize: '0.85rem' }}>Browse Files</button>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '1rem' }}>CSV should include: name, email, class, grade columns</p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setShowUpload(false)}>Cancel</button>
              <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Upload</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
