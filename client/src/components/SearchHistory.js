import React, { useState, useEffect } from 'react';
import { searchAPI } from '../services/api';
import './SearchHistory.css';

const SearchHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await searchAPI.getHistory();
      setHistory(response.data.data.searches);
    } catch (err) {
      setError('Failed to load search history');
      console.error('Error fetching history:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="search-history">
        <h3>📜 Your Search History</h3>
        <div className="spinner-small"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="search-history">
        <h3>📜 Your Search History</h3>
        <p className="error-text">{error}</p>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="search-history">
        <h3>📜 Your Search History</h3>
        <p className="empty-history">No search history yet. Start searching!</p>
      </div>
    );
  }

  return (
    <div className="search-history">
      <h3>📜 Your Search History</h3>
      <div className="history-list">
        {history.map((item, index) => (
          <div key={index} className="history-item">
            <div className="history-term">
              <span className="term-icon">🔍</span>
              <span className="term-text">{item.term}</span>
            </div>
            <span className="history-time">{formatDate(item.timestamp)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;
