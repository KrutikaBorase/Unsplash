import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { searchAPI } from '../services/api';
import TopSearches from '../components/TopSearches';
import SearchBar from '../components/SearchBar';
import ImageGrid from '../components/ImageGrid';
import SearchHistory from '../components/SearchHistory';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [searchResults, setSearchResults] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImages, setSelectedImages] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');
  const [refreshHistory, setRefreshHistory] = useState(0);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, loading, navigate]);

  const handleSearch = async (term) => {
    if (!term || term.trim() === '') {
      setError('Please enter a search term');
      return;
    }

    setIsSearching(true);
    setError('');
    setSelectedImages([]);

    try {
      const response = await searchAPI.search(term);
      setSearchResults(response.data.data);
      setSearchTerm(term);
      setRefreshHistory(prev => prev + 1); // Trigger history refresh
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to search images');
      setSearchResults(null);
    } finally {
      setIsSearching(false);
    }
  };

  const handleImageSelect = (imageId) => {
    setSelectedImages(prev => {
      if (prev.includes(imageId)) {
        return prev.filter(id => id !== imageId);
      } else {
        return [...prev, imageId];
      }
    });
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="container">
          <div className="header-content">
            <h1>🖼️ Unsplash Search</h1>
            <div className="user-info">
              {user?.avatar && (
                <img 
                  src={user.avatar} 
                  alt={user.displayName} 
                  className="user-avatar"
                />
              )}
              <span className="user-name">{user?.displayName}</span>
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="container">
          <TopSearches />
          
          <div className="search-section">
            <SearchBar onSearch={handleSearch} isSearching={isSearching} />
            
            {error && (
              <div className="error-message">{error}</div>
            )}

            {isSearching && (
              <div className="loading-container">
                <div className="spinner"></div>
                <p>Searching for images...</p>
              </div>
            )}

            {searchResults && !isSearching && (
              <>
                <div className="search-info">
                  <h2>
                    You searched for "{searchTerm}" -- {searchResults.total} results
                  </h2>
                  {selectedImages.length > 0 && (
                    <div className="selected-counter">
                      Selected: {selectedImages.length} images
                    </div>
                  )}
                </div>

                <ImageGrid
                  images={searchResults.results}
                  selectedImages={selectedImages}
                  onImageSelect={handleImageSelect}
                />
              </>
            )}
          </div>

          <SearchHistory key={refreshHistory} />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
