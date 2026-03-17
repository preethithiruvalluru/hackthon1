import React, { useState, useRef, useEffect } from 'react';

const INITIAL_MESSAGES = [
  { from: 'bot', text: "Hi! I'm EduBuddy 🤖 — your 24/7 AI learning assistant. I can help with math, science, and any subject doubts. What would you like to learn today?" },
];

const QUICK = [
  'Explain quadratic formula',
  'How does Pythagoras theorem work?',
  'What is coordinate geometry?',
  'Help with trigonometry',
];

const BOT_ANSWERS = {
  'quadratic': "📐 **Quadratic Formula**\n\nThe quadratic formula solves equations of the form **ax² + bx + c = 0**:\n\n```\nx = (-b ± √(b² - 4ac)) / 2a\n```\n\n**Step-by-step:**\n1. Identify a, b, c from your equation\n2. Calculate the discriminant: D = b² - 4ac\n3. If D > 0 → two real roots\n4. If D = 0 → one real root\n5. If D < 0 → no real roots (complex)\n\nWould you like a worked example? 😊",
  'pythagoras': "📐 **Pythagoras' Theorem**\n\nFor a right-angled triangle:\n\n```\na² + b² = c²\n```\n\nWhere **c** is the hypotenuse (longest side).\n\n**Example:** If a=3 and b=4:\n- c² = 3² + 4² = 9 + 16 = 25\n- c = √25 = **5**\n\nThis is called a **Pythagorean Triple** (3,4,5)! 🎯",
  'coordinate': "🗺️ **Coordinate Geometry**\n\nCoordinate geometry (or analytic geometry) uses numbers on the **Cartesian plane** to define the positions of points:\n\n- Horizontal axis: **X-axis**\n- Vertical axis: **Y-axis**\n- A point is written as **(x, y)**\n\n**Key formulas:**\n- Distance: d = √((x₂-x₁)² + (y₂-y₁)²)\n- Midpoint: M = ((x₁+x₂)/2, (y₁+y₂)/2)\n- Slope: m = (y₂-y₁)/(x₂-x₁)",
  'trigonometry': "📐 **Trigonometry Basics**\n\nTrigonometry studies the relationship between angles and sides in triangles.\n\n**Core ratios (SOH-CAH-TOA):**\n```\nsin(θ) = Opposite / Hypotenuse\ncos(θ) = Adjacent / Hypotenuse\ntan(θ) = Opposite / Adjacent\n```\n\n**Key values:**\n| Angle | sin | cos | tan |\n|-------|-----|-----|-----|\n| 0°    |  0  |  1  |  0  |\n| 30°   | 0.5 | √3/2| 1/√3|\n| 90°   |  1  |  0  | ∞   |",
  'default': "Great question! Let me think about that... 🤔\n\nBased on your current class topics (Class 10A - Mathematics), I recommend reviewing:\n- **Chapter 4:** Quadratic Equations\n- **Chapter 6:** Triangles\n\nCould you be more specific about what topic you're struggling with? I can give you step-by-step explanations! 😊",
};

function getBotReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes('quadratic') || lower.includes('formula')) return BOT_ANSWERS.quadratic;
  if (lower.includes('pythagoras') || lower.includes('theorem')) return BOT_ANSWERS.pythagoras;
  if (lower.includes('coordinate') || lower.includes('geometry')) return BOT_ANSWERS.coordinate;
  if (lower.includes('trigonometry') || lower.includes('trig') || lower.includes('sin') || lower.includes('cos')) return BOT_ANSWERS.trigonometry;
  return BOT_ANSWERS.default;
}

function MessageBubble({ msg }) {
  const isBot = msg.from === 'bot';
  return (
    <div style={{ display: 'flex', gap: '0.75rem', justifyContent: isBot ? 'flex-start' : 'flex-end', marginBottom: '1rem' }}>
      {isBot && (
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #06b6d4, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0, alignSelf: 'flex-end' }}>🤖</div>
      )}
      <div style={{ maxWidth: '78%', padding: '0.85rem 1rem', borderRadius: isBot ? '4px 16px 16px 16px' : '16px 4px 16px 16px', background: isBot ? 'var(--bg-card2)' : 'linear-gradient(135deg, rgba(6,182,212,0.25), rgba(99,102,241,0.2))', border: `1px solid ${isBot ? 'var(--border)' : 'rgba(6,182,212,0.3)'}`, color: '#e2e8f0', fontSize: '0.875rem', lineHeight: 1.7, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
        {msg.text}
        {msg.typing && <span style={{ opacity: 0.6 }}>●●●</span>}
      </div>
    </div>
  );
}

export default function StudentChatbot() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, typing]);

  const send = async (text) => {
    if (!text.trim()) return;
    setMessages(m => [...m, { from: 'user', text }]);
    setInput('');
    setTyping(true);
    await new Promise(r => setTimeout(r, 1200 + Math.random() * 600));
    setTyping(false);
    setMessages(m => [...m, { from: 'bot', text: getBotReply(text) }]);
  };

  const handleKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); } };

  return (
    <div className="animate-fadeIn" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 4rem)', maxHeight: 760 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
        <div style={{ width: 46, height: 46, borderRadius: 14, background: 'linear-gradient(135deg, #06b6d4, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', boxShadow: '0 0 20px rgba(6,182,212,0.4)' }} className="animate-float">🤖</div>
        <div>
          <h1 style={{ fontWeight: 800, color: '#f1f5f9', fontSize: '1.2rem' }}>EduBuddy AI</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981' }} className="animate-pulse-glow" />
            <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600 }}>Online • Ready to help 24/7</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.25rem' }}>
        {messages.map((m, i) => <MessageBubble key={i} msg={m} />)}
        {typing && (
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #06b6d4, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>🤖</div>
            <div style={{ padding: '0.75rem 1rem', borderRadius: '4px 16px 16px 16px', background: 'var(--bg-card2)', border: '1px solid var(--border)', display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: '#06b6d4', animation: `float ${0.6 + i * 0.2}s ease-in-out infinite` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick suggestions */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.75rem 0' }}>
        {QUICK.map(q => (
          <button key={q} onClick={() => send(q)} style={{ padding: '0.35rem 0.75rem', borderRadius: 100, border: '1px solid rgba(6,182,212,0.3)', background: 'rgba(6,182,212,0.06)', color: '#06b6d4', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s', fontWeight: 500 }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(6,182,212,0.15)'}
            onMouseOut={e => e.currentTarget.style.background = 'rgba(6,182,212,0.06)'}>
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-end' }}>
        <textarea className="input-field" style={{ flex: 1, resize: 'none', minHeight: 46, maxHeight: 120, fontSize: '0.9rem', lineHeight: 1.5, paddingTop: '0.75rem' }} placeholder="Ask EduBuddy anything... (Press Enter to send)" value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey} rows={1} />
        <button className="btn-primary" onClick={() => send(input)} disabled={!input.trim() || typing} style={{ height: 46, width: 46, padding: 0, justifyContent: 'center', flexShrink: 0, display: 'flex', alignItems: 'center' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </div>
    </div>
  );
}
