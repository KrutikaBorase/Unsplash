import React, { useState, useEffect } from 'react';
import { searchAPI } from '../services/api';
import './TopSearches.css';

const TopSearches = () => {
  const [topSearches, setTopSearches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTopSearches();
  }, []);

  const fetchTopSearches = async () => {
    try {
      const response = await searchAPI.getTopSearches();
      setTopSearches(response.data.data);
    } catch (error) {
      console.error('Failed to fetch top searches:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="top-searches-banner">
        <div className="spinner-small"></div>
      </div>
    );
  }

  if (topSearches.length === 0) {
    return null;
  }

  return (
    <div className="top-searches-banner">
      <div className="banner-content">
        <h3>🔥 Top Searches</h3>
        <div className="search-tags">
          {topSearches.map((search, index) => (
            <span key={index} className="search-tag">
              {search.term}
              <span className="search-count">{search.count}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopSearches;
