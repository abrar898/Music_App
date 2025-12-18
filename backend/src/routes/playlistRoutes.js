const express = require('express');
const router = express.Router();
const playlistController = require('../controllers/playlistController');

/**
 * Playlist Routes
 * @route /api/playlists
 */

// Get all playlists
router.get('/', playlistController.getAllPlaylists);

// Get single playlist
router.get('/:id', playlistController.getPlaylistById);

// Create playlist
router.post('/', playlistController.createPlaylist);

// Update playlist
router.put('/:id', playlistController.updatePlaylist);

// Delete playlist
router.delete('/:id', playlistController.deletePlaylist);

// Add song to playlist
router.post('/:id/songs', playlistController.addSongToPlaylist);

// Remove song from playlist
router.delete('/:id/songs', playlistController.removeSongFromPlaylist);

// Reorder songs in playlist
router.put('/:id/reorder', playlistController.reorderPlaylistSongs);

// Follow/unfollow playlist
router.post('/:id/follow', playlistController.toggleFollowPlaylist);

module.exports = router;
