const express = require('express');
const router = express.Router();
const genreController = require('../controllers/genreController');

/**
 * Genre Routes
 * @route /api/genres
 */

// Get all genres
router.get('/', genreController.getAllGenres);

// Get single genre
router.get('/:id', genreController.getGenreById);

// Get songs by genre
router.get('/:id/songs', genreController.getGenreSongs);

// Create genre
router.post('/', genreController.createGenre);

// Update genre
router.put('/:id', genreController.updateGenre);

// Delete genre
router.delete('/:id', genreController.deleteGenre);

module.exports = router;
