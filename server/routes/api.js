const express = require('express');
const router = express.Router();
const Search = require('../models/Search');
const { searchImages } = require('../services/unsplash');
const { ensureAuthenticated } = require('../middleware/auth');

/**
 * @route   GET /api/top-searches
 * @desc    Get top 5 most frequent search terms across all users
 * @access  Public
 */
router.get('/top-searches', async (req, res) => {
  try {
    const topSearches = await Search.aggregate([
      {
        $group: {
          _id: '$term',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
      {
        $limit: 5,
      },
      {
        $project: {
          _id: 0,
          term: '$_id',
          count: 1,
        },
      },
    ]);

    res.json({
      success: true,
      data: topSearches,
    });
  } catch (error) {
    console.error('Error fetching top searches:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch top searches',
    });
  }
});

/**
 * @route   POST /api/search
 * @desc    Search for images and store search history
 * @access  Private (requires authentication)
 */
router.post('/search', ensureAuthenticated, async (req, res) => {
  try {
    const { term, page = 1, perPage = 20 } = req.body;

    if (!term || term.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Search term is required',
      });
    }

    // Save search to database
    await Search.create({
      userId: req.user._id,
      term: term.trim().toLowerCase(),
      timestamp: new Date(),
    });

    // Fetch images from Unsplash
    const unsplashResults = await searchImages(term, page, perPage);

    res.json({
      success: true,
      message: `You searched for "${term}"`,
      data: unsplashResults.data,
    });
  } catch (error) {
    console.error('Error performing search:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to perform search',
    });
  }
});

/**
 * @route   GET /api/history
 * @desc    Get logged-in user's search history
 * @access  Private (requires authentication)
 */
router.get('/history', ensureAuthenticated, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const page = parseInt(req.query.page) || 1;
    const skip = (page - 1) * limit;

    const searches = await Search.find({ userId: req.user._id })
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit)
      .select('term timestamp -_id');

    const total = await Search.countDocuments({ userId: req.user._id });

    res.json({
      success: true,
      data: {
        searches,
        pagination: {
          total,
          page,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error('Error fetching search history:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch search history',
    });
  }
});

module.exports = router;
