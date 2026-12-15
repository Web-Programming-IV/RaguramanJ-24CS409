import { useEffect, useState } from 'react';

export default function App() {
  const [health, setHealth] = useState(null);
  const [layers, setLayers] = useState([]);
  const [connectionError, setConnectionError] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [serverReply, setServerReply] = useState('');

  async function fetchBackendStatus() {
    setConnectionError('');
    try {
      const [healthRes, mernRes] = await Promise.all([
        fetch('/api/health'),
        fetch('/api/mern-info'),
      ]);

      if (!healthRes.ok || !mernRes.ok) {
        throw new Error('Failed to reach Express backend.');
      }

      const healthData = await healthRes.json();
      const mernData = await mernRes.json();
      setHealth(healthData);
      setLayers(mernData.layers || []);
    } catch (err) {
      setHealth(null);
      setConnectionError(err.message || 'Backend server is not reachable.');
    }
  }

  useEffect(() => {
    fetchBackendStatus();
  }, []);

  async function handleSendMessage(e) {
    e.preventDefault();
    setServerReply('');
    setConnectionError('');

    try {
      const res = await fetch('/api/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Message request failed.');
      }
      setServerReply(data.reply);
    } catch (err) {
      setConnectionError(err.message);
    }
  }

  return (
    <div className="exp1-container">
      <header className="exp1-header">
        <div className="exp1-brand">
          <div className="exp1-logo-box">
            <img src="/quickbite-logo.webp" alt="QuickBite Official Logo" />
          </div>
          <div>
            <h1>QuickBite – Experiment 1</h1>
            <p>Order • Enjoy • Repeat | Introduction to MERN Stack</p>
          </div>
        </div>

        <span className={`exp1-pill ${health ? 'ok' : 'err'}`}>
          {health ? 'Express Backend Connected' : 'Backend Disconnected'}
        </span>
      </header>

      <div className="exp1-grid">
        <section className="exp1-card">
          <h2>Backend Server Status (GET /api/health)</h2>
          {health ? (
            <div>
              <div className="exp1-info-row">
                <span>Application</span>
                <strong>{health.app}</strong>
              </div>
              <div className="exp1-info-row">
                <span>Runtime</span>
                <strong>{health.runtime}</strong>
              </div>
              <div className="exp1-info-row">
                <span>Framework</span>
                <strong>{health.framework}</strong>
              </div>
              <div className="exp1-info-row">
                <span>Server Time</span>
                <strong>{new Date(health.timestamp).toLocaleTimeString()}</strong>
              </div>
            </div>
          ) : (
            <p style={{ color: '#777777', fontSize: 14 }}>
              Start the Express server on port 5000 to view live status.
            </p>
          )}

          <button
            type="button"
            className="exp1-btn"
            style={{ marginTop: 14 }}
            onClick={fetchBackendStatus}
          >
            Refresh Backend Connection
          </button>

          {connectionError && <div className="exp1-error">{connectionError}</div>}
        </section>

        <section className="exp1-card">
          <h2>Test Frontend ↔ Backend Communication</h2>
          <p style={{ marginTop: 0, fontSize: 14, color: '#777777' }}>
            Send a message from React to the Node.js + Express backend (POST /api/message).
          </p>

          <form onSubmit={handleSendMessage}>
            <input
              type="text"
              className="exp1-input"
              placeholder="Your Name (e.g. Raguraman)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              className="exp1-input"
              placeholder="Message for QuickBite Server"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button type="submit" className="exp1-btn">
              Send to Express Server
            </button>
          </form>

          {serverReply && <div className="exp1-reply">{serverReply}</div>}
        </section>
      </div>

      <section>
        <h2 style={{ marginBottom: 14, color: '#080808' }}>
          QuickBite MERN Stack Architecture
        </h2>
        <div className="exp1-layers">
          {layers.map((layer) => (
            <div key={layer.letter} className="exp1-layer-card">
              <div className="exp1-letter">{layer.letter}</div>
              <h3 style={{ margin: '0 0 6px', fontSize: 17 }}>{layer.name}</h3>
              <p style={{ margin: 0, fontSize: 13, color: '#777777', lineHeight: 1.55 }}>
                {layer.role}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
