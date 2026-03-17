import React, { useState } from 'react';

const TESTS = [
  { id: 1, name: 'Mid Term Mathematics Quiz', class: '10A, 10B', questions: 20, duration: 45, status: 'active', date: '2026-03-20' },
  { id: 2, name: 'Trigonometry Assessment', class: '11A', questions: 15, duration: 30, status: 'draft', date: '2026-03-25' },
  { id: 3, name: 'Algebra Unit Test', class: '10A', questions: 25, duration: 60, status: 'completed', date: '2026-03-10' },
];

const WIZARD_STEPS = ['Details', 'Questions', 'Settings', 'Review'];

export default function TeacherTests() {
  const [showWizard, setShowWizard] = useState(false);
  const [step, setStep] = useState(0);
  const [questions, setQuestions] = useState([{ type: 'mcq', text: '', options: ['', '', '', ''], answer: 0 }]);
  const [testDetails, setTestDetails] = useState({ name: '', class: '', duration: 45, date: '', timer: true });

  const addQuestion = () => setQuestions([...questions, { type: 'mcq', text: '', options: ['', '', '', ''], answer: 0 }]);

  const statusBadge = { active: 'badge-green', draft: 'badge-yellow', completed: 'badge-blue' };

  return (
    <div className="animate-fadeIn">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9' }}>Tests</h1>
          <p style={{ color: '#64748b' }}>Create and manage assessments</p>
        </div>
        <button className="btn-primary" onClick={() => { setShowWizard(true); setStep(0); }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Create Test
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {TESTS.map((t, i) => (
          <div key={t.id} className="card animate-fadeIn" style={{ animationDelay: `${i * 0.08}s` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span className={`badge ${statusBadge[t.status]}`} style={{ textTransform: 'capitalize' }}>{t.status}</span>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{t.date}</span>
            </div>
            <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '0.5rem' }}>{t.name}</h3>
            <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '1rem' }}>Class: {t.class}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: '0.5rem', textAlign: 'center' }}>
                <div style={{ fontWeight: 700, color: '#8b5cf6' }}>{t.questions}</div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Questions</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: '0.5rem', textAlign: 'center' }}>
                <div style={{ fontWeight: 700, color: '#06b6d4' }}>{t.duration}m</div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Duration</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="btn-secondary" style={{ flex: 1, fontSize: '0.8rem', padding: '0.45rem', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                View
              </button>
              {t.status !== 'completed' && (
                <button className="btn-primary" style={{ flex: 1, fontSize: '0.8rem', padding: '0.45rem', justifyContent: 'center' }}>Edit</button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Test Creation Wizard */}
      {showWizard && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="card animate-fadeIn" style={{ width: 620, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontWeight: 700, fontSize: '1.15rem', color: '#f1f5f9' }}>Test Creation Wizard</h2>
              <button onClick={() => setShowWizard(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>

            {/* Steps */}
            <div style={{ display: 'flex', gap: '0', marginBottom: '2rem' }}>
              {WIZARD_STEPS.map((s, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }} onClick={() => setStep(i)}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: i <= step ? 'linear-gradient(135deg, #8b5cf6, #6366f1)' : 'rgba(255,255,255,0.06)', border: `2px solid ${i <= step ? '#8b5cf6' : '#334155'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, color: i <= step ? 'white' : '#64748b', transition: 'all 0.3s', zIndex: 1, position: 'relative' }}>
                    {i < step ? '✓' : i + 1}
                    {i < WIZARD_STEPS.length - 1 && <div style={{ position: 'absolute', left: '100%', width: '100%', height: 2, background: i < step ? '#8b5cf6' : '#334155', top: '50%', transform: 'translateY(-50%)' }} />}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: i === step ? '#a78bfa' : '#64748b', marginTop: '0.4rem', fontWeight: i === step ? 700 : 400 }}>{s}</div>
                </div>
              ))}
            </div>

            {/* Step content */}
            {step === 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div><label style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>Test Name</label>
                  <input className="input-field" placeholder="e.g. Mid Term Mathematics Quiz" value={testDetails.name} onChange={e => setTestDetails({...testDetails, name: e.target.value})} /></div>
                <div><label style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>Assign to Class</label>
                  <select className="input-field" value={testDetails.class} onChange={e => setTestDetails({...testDetails, class: e.target.value})}>
                    <option>Select class...</option><option>10A</option><option>10B</option><option>11A</option><option>11B</option><option>9A</option>
                  </select></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div><label style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>Duration (min)</label>
                    <input className="input-field" type="number" value={testDetails.duration} onChange={e => setTestDetails({...testDetails, duration: e.target.value})} /></div>
                  <div><label style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>Schedule Date</label>
                    <input className="input-field" type="date" value={testDetails.date} onChange={e => setTestDetails({...testDetails, date: e.target.value})} /></div>
                </div>
              </div>
            )}
            {step === 1 && (
              <div>
                {questions.map((q, qi) => (
                  <div key={qi} className="card" style={{ marginBottom: '1rem', background: 'rgba(255,255,255,0.02)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <span style={{ fontWeight: 700, color: '#94a3b8', fontSize: '0.85rem' }}>Q{qi + 1}</span>
                      <select style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', borderRadius: 6, color: '#94a3b8', padding: '0.2rem 0.5rem', fontSize: '0.8rem', cursor: 'pointer' }} value={q.type} onChange={e => { const newQ = [...questions]; newQ[qi].type = e.target.value; setQuestions(newQ); }}>
                        <option value="mcq">MCQ</option><option value="descriptive">Descriptive</option><option value="coding">Coding</option>
                      </select>
                    </div>
                    <input className="input-field" placeholder={`Question ${qi + 1}...`} value={q.text} style={{ marginBottom: '0.75rem' }} onChange={e => { const newQ = [...questions]; newQ[qi].text = e.target.value; setQuestions(newQ); }} />
                    {q.type === 'mcq' && (
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                        {q.options.map((opt, oi) => (
                          <input key={oi} className="input-field" placeholder={`Option ${String.fromCharCode(65 + oi)}`} value={opt} style={{ fontSize: '0.85rem' }} onChange={e => { const newQ = [...questions]; newQ[qi].options[oi] = e.target.value; setQuestions(newQ); }} />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <button className="btn-secondary" onClick={addQuestion} style={{ width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  Add Question
                </button>
              </div>
            )}
            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                  <div style={{ width: 44, height: 24, borderRadius: 12, background: testDetails.timer ? '#8b5cf6' : '#334155', cursor: 'pointer', position: 'relative', transition: 'background 0.2s' }} onClick={() => setTestDetails({...testDetails, timer: !testDetails.timer})}>
                    <div style={{ position: 'absolute', top: 2, left: testDetails.timer ? 20 : 2, width: 20, height: 20, borderRadius: '50%', background: 'white', transition: 'left 0.2s' }} />
                  </div>
                  <span style={{ fontWeight: 600, color: '#e2e8f0' }}>Enable Timer</span>
                </label>
                <p style={{ color: '#64748b', fontSize: '0.85rem' }}>Students will see a countdown timer during the test.</p>
                <div><label style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>Passing Score (%)</label>
                  <input className="input-field" type="number" defaultValue={60} style={{ maxWidth: 180 }} /></div>
                <div><label style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>Max Attempts</label>
                  <select className="input-field" style={{ maxWidth: 180 }}><option>1</option><option>2</option><option>3</option></select></div>
              </div>
            )}
            {step === 3 && (
              <div>
                <div className="alert-warning" style={{ marginBottom: '1rem' }}>Review your test before publishing. Once published, questions cannot be changed.</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div className="card" style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                      <div><span style={{ fontSize: '0.75rem', color: '#64748b' }}>Name</span><p style={{ fontWeight: 600, color: '#e2e8f0' }}>{testDetails.name || 'Untitled Test'}</p></div>
                      <div><span style={{ fontSize: '0.75rem', color: '#64748b' }}>Class</span><p style={{ fontWeight: 600, color: '#e2e8f0' }}>{testDetails.class || '—'}</p></div>
                      <div><span style={{ fontSize: '0.75rem', color: '#64748b' }}>Questions</span><p style={{ fontWeight: 600, color: '#e2e8f0' }}>{questions.length}</p></div>
                      <div><span style={{ fontSize: '0.75rem', color: '#64748b' }}>Duration</span><p style={{ fontWeight: 600, color: '#e2e8f0' }}>{testDetails.duration} min</p></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
              <button className="btn-secondary" onClick={() => step > 0 ? setStep(step - 1) : setShowWizard(false)}>
                {step === 0 ? 'Cancel' : '← Back'}
              </button>
              <button className="btn-primary" onClick={() => step < 3 ? setStep(step + 1) : setShowWizard(false)} style={{ background: step === 3 ? 'linear-gradient(135deg, #10b981, #059669)' : undefined }}>
                {step === 3 ? '✓ Publish Test' : 'Next →'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
