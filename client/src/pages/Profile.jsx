import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './Profile.css';

function Profile() {
  const { logout } = useAuth();
  const [profile, setProfile] = useState({
    age: '',
    weight: '',
    height: '',
    gender: '',
    goals: '',
    preferences: {}
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await axios.get('/api/profile');
      setProfile({
        age: response.data.age || '',
        weight: response.data.weight || '',
        height: response.data.height || '',
        gender: response.data.gender || '',
        goals: response.data.goals || '',
        preferences: response.data.preferences || {}
      });
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      await axios.put('/api/profile', profile);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error updating profile');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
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
        <div className="profile-container">
          <h2>Your Profile</h2>
          <p className="profile-subtitle">
            Help your AI coaches provide personalized advice by sharing your information
          </p>

          {message && (
            <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="age">Age</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={profile.age}
                  onChange={handleChange}
                  placeholder="Enter your age"
                />
              </div>

              <div className="form-group">
                <label htmlFor="gender">Gender</label>
                <select
                  id="gender"
                  name="gender"
                  value={profile.gender}
                  onChange={handleChange}
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="weight">Weight (lbs)</label>
                <input
                  type="number"
                  step="0.1"
                  id="weight"
                  name="weight"
                  value={profile.weight}
                  onChange={handleChange}
                  placeholder="Enter your weight"
                />
              </div>

              <div className="form-group">
                <label htmlFor="height">Height (inches)</label>
                <input
                  type="number"
                  step="0.1"
                  id="height"
                  name="height"
                  value={profile.height}
                  onChange={handleChange}
                  placeholder="Enter your height"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="goals">Your Goals</label>
              <textarea
                id="goals"
                name="goals"
                value={profile.goals}
                onChange={handleChange}
                rows="4"
                placeholder="What are your health and fitness goals? Be specific..."
              />
            </div>

            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
