const axios = require('axios');

const UNSPLASH_API_URL = 'https://api.unsplash.com';

/**
 * Search for images on Unsplash
 * @param {string} query - Search term
 * @param {number} page - Page number (default: 1)
 * @param {number} perPage - Results per page (default: 20)
 * @returns {Promise} - Unsplash API response
 */
const searchImages = async (query, page = 1, perPage = 20) => {
  // Check if API key is configured
  if (!process.env.UNSPLASH_ACCESS_KEY || process.env.UNSPLASH_ACCESS_KEY === 'your-unsplash-access-key') {
    throw new Error('Unsplash API key is not configured. Please add UNSPLASH_ACCESS_KEY to your .env file.');
  }

  try {
    const response = await axios.get(`${UNSPLASH_API_URL}/search/photos`, {
      params: {
        query,
        page,
        per_page: perPage,
      },
      headers: {
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
      },
    });

    return {
      success: true,
      data: {
        total: response.data.total,
        totalPages: response.data.total_pages,
        results: response.data.results.map(photo => ({
          id: photo.id,
          description: photo.description || photo.alt_description,
          urls: {
            raw: photo.urls.raw,
            full: photo.urls.full,
            regular: photo.urls.regular,
            small: photo.urls.small,
            thumb: photo.urls.thumb,
          },
          links: {
            html: photo.links.html,
            download: photo.links.download,
          },
          user: {
            name: photo.user.name,
            username: photo.user.username,
            profile: photo.user.links.html,
          },
          width: photo.width,
          height: photo.height,
          color: photo.color,
          likes: photo.likes,
        })),
      },
    };
  } catch (error) {
    console.error('Unsplash API Error:', error.response?.data || error.message);
    throw new Error(
      error.response?.data?.errors?.[0] || 
      'Failed to fetch images from Unsplash'
    );
  }
};

module.exports = { searchImages };
