const express = require('express');
const router = express.Router();
const songController = require('../controllers/songController');

/**
 * Song Routes
 * @route /api/songs
 */

// Get all songs from database
router.get('/', songController.getAllSongs);

// Search songs from JioSaavn API
router.get('/search', songController.searchSongsFromAPI);

// Get trending songs
router.get('/trending', songController.getTrendingSongs);

// Get single song
router.get('/:id', songController.getSongById);

// Create custom song
router.post('/', songController.createSong);

// Add song from JioSaavn to database
router.post('/add-from-jiosaavn', songController.addSongFromJioSaavn);

// Update song
router.put('/:id', songController.updateSong);

// Delete song
router.delete('/:id', songController.deleteSong);

// Like a song
router.post('/:id/like', songController.likeSong);

module.exports = router;
