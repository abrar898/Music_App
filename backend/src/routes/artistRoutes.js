const express = require('express');
const router = express.Router();
const artistController = require('../controllers/artistController');

/**
 * Artist Routes
 * @route /api/artists
 */

// Get all artists
router.get('/', artistController.getAllArtists);

// Search artists from JioSaavn API
router.get('/search', artistController.searchArtistsFromAPI);

// Get single artist
router.get('/:id', artistController.getArtistById);

// Get artist's songs
router.get('/:id/songs', artistController.getArtistSongs);

// Create artist
router.post('/', artistController.createArtist);

// Update artist
router.put('/:id', artistController.updateArtist);

// Delete artist
router.delete('/:id', artistController.deleteArtist);

// Follow/unfollow artist
router.post('/:id/follow', artistController.toggleFollowArtist);

module.exports = router;
