import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DEMO_USERS = [
  { label: 'Super Admin', email: 'admin@edusense.ai', password: 'Admin@2024Secure', color: '#6366f1' },
  { label: 'Teacher', email: 'teacher@edusense.ai', password: 'Teacher@2024Edu', color: '#8b5cf6' },
  { label: 'Student', email: 'student@edusense.ai', password: 'Student@2024Learn', color: '#06b6d4' },
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(email, password);
    setLoading(false);
    if (result.success) {
      if (result.role === 'admin') navigate('/admin');
      else if (result.role === 'teacher') navigate('/teacher');
      else navigate('/student');
    } else {
      setError(result.error);
    }
  };

  const fillDemo = (u) => {
    setEmail(u.email);
    setPassword(u.password);
    setError('');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
      {/* Background orbs */}
      <div style={{ position:'absolute', top:'10%', left:'10%', width:300, height:300, borderRadius:'50%', background:'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'10%', right:'10%', width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)', pointerEvents:'none' }} />

      <div className="animate-fadeIn" style={{ width:'100%', maxWidth:460 }}>
        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:'2rem' }}>
          <div style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', width:64, height:64, borderRadius:16, background:'linear-gradient(135deg, #6366f1, #8b5cf6)', marginBottom:'1rem', boxShadow:'0 0 30px rgba(99,102,241,0.5)' }} className="animate-float">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
            </svg>
          </div>
          <h1 style={{ fontSize:'2rem', fontWeight:800, letterSpacing:'-0.02em' }} className="gradient-text">EduSense</h1>
          <p style={{ color:'#94a3b8', marginTop:'0.25rem', fontSize:'0.95rem' }}>AI-Powered Educational Analytics</p>
        </div>

        {/* Card */}
        <div className="glass" style={{ padding:'2rem' }}>
          <h2 style={{ fontSize:'1.25rem', fontWeight:700, marginBottom:'1.5rem', color:'#f1f5f9' }}>Sign In to Your Portal</h2>

          {error && (
            <div className="alert-danger" style={{ marginBottom:'1rem', display:'flex', alignItems:'center', gap:'0.5rem' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom:'1rem' }}>
              <label style={{ display:'block', fontSize:'0.85rem', fontWeight:600, color:'#94a3b8', marginBottom:'0.5rem' }}>Email Address</label>
              <input className="input-field" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div style={{ marginBottom:'1.5rem' }}>
              <label style={{ display:'block', fontSize:'0.85rem', fontWeight:600, color:'#94a3b8', marginBottom:'0.5rem' }}>Password</label>
              <input className="input-field" type="password" placeholder="••••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <button className="btn-primary" type="submit" style={{ width:'100%', justifyContent:'center', padding:'0.8rem', fontSize:'1rem' }} disabled={loading}>
              {loading ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation:'spin-slow 1s linear infinite' }}><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity=".25"/><path d="M21 12a9 9 0 01-9 9"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
              )}
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Demo accounts */}
          <div style={{ marginTop:'1.5rem', paddingTop:'1.5rem', borderTop:'1px solid rgba(255,255,255,0.08)' }}>
            <p style={{ fontSize:'0.8rem', color:'#64748b', marginBottom:'0.75rem', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em' }}>Quick Access Demo</p>
            <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem' }}>
              {DEMO_USERS.map(u => (
                <button key={u.email} onClick={() => fillDemo(u)} style={{ display:'flex', alignItems:'center', gap:'0.75rem', padding:'0.6rem 0.85rem', borderRadius:8, border:`1px solid rgba(255,255,255,0.08)`, background:'rgba(255,255,255,0.03)', cursor:'pointer', transition:'all 0.2s', color:'#f1f5f9', textAlign:'left' }}
                  onMouseOver={e => e.currentTarget.style.borderColor = u.color}
                  onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}>
                  <div style={{ width:32, height:32, borderRadius:8, background:`linear-gradient(135deg, ${u.color}33, ${u.color}22)`, border:`1px solid ${u.color}55`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={u.color} strokeWidth="2.5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  </div>
                  <div>
                    <div style={{ fontSize:'0.85rem', fontWeight:600 }}>{u.label}</div>
                    <div style={{ fontSize:'0.75rem', color:'#64748b' }}>{u.email}</div>
                  </div>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" style={{ marginLeft:'auto' }}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
              ))}
            </div>
          </div>
        </div>

        <p style={{ textAlign:'center', color:'#475569', fontSize:'0.8rem', marginTop:'1.5rem' }}>
          EduSense v1.0 — Powered by AI Concept Drift Detection
        </p>
      </div>
    </div>
  );
}
