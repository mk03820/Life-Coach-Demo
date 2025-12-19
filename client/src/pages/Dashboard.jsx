import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './Dashboard.css';

function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [gpts, setGpts] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [gptsResponse, conversationsResponse] = await Promise.all([
        axios.get('/api/gpts'),
        axios.get('/api/conversations')
      ]);
      setGpts(gptsResponse.data);
      setConversations(conversationsResponse.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const startNewConversation = async (gptId) => {
    try {
      const response = await axios.post('/api/conversations', {
        gpt_id: gptId,
        title: 'New Conversation'
      });
      navigate(`/chat/${response.data.id}`);
    } catch (error) {
      console.error('Error creating conversation:', error);
    }
  };

  const deleteConversation = async (conversationId) => {
    if (!window.confirm('Are you sure you want to delete this conversation?')) {
      return;
    }

    try {
      await axios.delete(`/api/conversations/${conversationId}`);
      setConversations(conversations.filter(c => c.id !== conversationId));
    } catch (error) {
      console.error('Error deleting conversation:', error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <h1>Life Coach</h1>
          <div className="navbar-links">
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/profile">Profile</Link>
            <button onClick={logout} className="btn-logout">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="dashboard">
          <section className="gpts-section">
            <h2>Your AI Coaches</h2>
            <div className="gpts-grid">
              {gpts.map((gpt) => (
                <div key={gpt.id} className="gpt-card">
                  <h3>{gpt.name}</h3>
                  <p>{gpt.description}</p>
                  <button
                    onClick={() => startNewConversation(gpt.id)}
                    className="btn-start-chat"
                  >
                    Start Conversation
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="conversations-section">
            <h2>Recent Conversations</h2>
            {conversations.length === 0 ? (
              <p className="empty-state">
                No conversations yet. Start a conversation with one of your AI coaches above!
              </p>
            ) : (
              <div className="conversations-list">
                {conversations.map((conversation) => (
                  <div key={conversation.id} className="conversation-item">
                    <div className="conversation-info">
                      <h4>{conversation.title}</h4>
                      <p className="conversation-meta">
                        <span className="gpt-name">{conversation.gpt_name}</span>
                        <span className="date">{formatDate(conversation.updated_at)}</span>
                      </p>
                    </div>
                    <div className="conversation-actions">
                      <Link
                        to={`/chat/${conversation.id}`}
                        className="btn-continue"
                      >
                        Continue
                      </Link>
                      <button
                        onClick={() => deleteConversation(conversation.id)}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
