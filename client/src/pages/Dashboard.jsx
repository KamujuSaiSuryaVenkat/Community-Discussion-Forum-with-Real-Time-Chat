import React from 'react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import DiscussionCard from '../components/DiscussionCard.jsx';

export default function Dashboard() {
  const [discussions, setDiscussions] = useState([]);
  const [search, setSearch] = useState('');

  const load = async () => {
    try {
      const { data } = await api.get(`/discussions?search=${search}`);
      setDiscussions(data);
    } catch (error) {
      console.error('Failed to load discussions:', error);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <main className="page">
      <section className="hero">
        <div>
          <h1>DiscusHub</h1>
          <p>Connect with passionate people, share ideas, and engage in meaningful discussions. Real-time chat, instant notifications, and a vibrant community await you.</p>
          <Link to="/create" className="primary-link">Start a New Discussion</Link>
        </div>
        <div className="stats">
          <b>{discussions.length}</b>
          <span>Active Discussions</span>
        </div>
      </section>

      <section>
        <div className="toolbar">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load()}
            placeholder="🔍 Search discussions, tags, topics, categories..."
          />
          <button onClick={load}>Search</button>
        </div>

        {discussions.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '60px 40px' }}>
            <p style={{ fontSize: '18px', color: '#94a3b8', marginBottom: '24px' }}>
              No discussions found. Be the first to start one! 🚀
            </p>
            <Link to="/create" className="primary-link">Create Discussion</Link>
          </div>
        ) : (
          <div className="grid">
            {discussions.map((d) => (
              <DiscussionCard key={d._id} discussion={d} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
