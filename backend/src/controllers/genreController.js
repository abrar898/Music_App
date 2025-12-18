const Genre = require('../models/Genre');
const Song = require('../models/Song');

/**
 * Genre Controller
 * Handles all genre-related operations
 */

// Get all genres
exports.getAllGenres = async (req, res) => {
    try {
        const { page = 1, limit = 50 } = req.query;

        const genres = await Genre.find()
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ popularity: -1, name: 1 });

        const count = await Genre.countDocuments();

        res.json({
            success: true,
            data: genres,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            total: count
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching genres',
            error: error.message
        });
    }
};

// Get single genre by ID
exports.getGenreById = async (req, res) => {
    try {
        const genre = await Genre.findById(req.params.id);

        if (!genre) {
            return res.status(404).json({
                success: false,
                message: 'Genre not found'
            });
        }

        // Get top songs in this genre
        const songs = await Song.find({ genre: genre._id })
            .populate('artist', 'name imageUrl')
            .limit(20)
            .sort({ playCount: -1 });

        res.json({
            success: true,
            data: {
                ...genre.toObject(),
                topSongs: songs
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching genre',
            error: error.message
        });
    }
};

// Create genre
exports.createGenre = async (req, res) => {
    try {
        const { name, description, imageUrl, color, popularity } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: 'Genre name is required'
            });
        }

        // Check if genre already exists
        const existingGenre = await Genre.findOne({
            name: { $regex: new RegExp(`^${name}$`, 'i') }
        });

        if (existingGenre) {
            return res.status(400).json({
                success: false,
                message: 'Genre already exists',
                data: existingGenre
            });
        }

        const genre = await Genre.create({
            name,
            description,
            imageUrl,
            color,
            popularity
        });

        res.status(201).json({
            success: true,
            message: 'Genre created successfully',
            data: genre
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating genre',
            error: error.message
        });
    }
};

// Update genre
exports.updateGenre = async (req, res) => {
    try {
        const genre = await Genre.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!genre) {
            return res.status(404).json({
                success: false,
                message: 'Genre not found'
            });
        }

        res.json({
            success: true,
            message: 'Genre updated successfully',
            data: genre
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating genre',
            error: error.message
        });
    }
};

// Delete genre
exports.deleteGenre = async (req, res) => {
    try {
        const genre = await Genre.findByIdAndDelete(req.params.id);

        if (!genre) {
            return res.status(404).json({
                success: false,
                message: 'Genre not found'
            });
        }

        res.json({
            success: true,
            message: 'Genre deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting genre',
            error: error.message
        });
    }
};

// Get songs by genre
exports.getGenreSongs = async (req, res) => {
    try {
        const { page = 1, limit = 20 } = req.query;

        const songs = await Song.find({ genre: req.params.id })
            .populate('artist', 'name imageUrl')
            .populate('genre', 'name color')
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ playCount: -1 });

        const count = await Song.countDocuments({ genre: req.params.id });

        res.json({
            success: true,
            data: songs,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            total: count
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching genre songs',
            error: error.message
        });
    }
};
