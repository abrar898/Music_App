const Artist = require('../models/Artist');
const Song = require('../models/Song');
const jiosaavnService = require('../services/jiosaavnService');

/**
 * Artist Controller
 * Handles all artist-related operations
 */

// Get all artists
exports.getAllArtists = async (req, res) => {
    try {
        const { page = 1, limit = 20, verified } = req.query;

        const filter = {};
        if (verified !== undefined) filter.verified = verified === 'true';

        const artists = await Artist.find(filter)
            .populate('genres', 'name color')
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ followers: -1 });

        const count = await Artist.countDocuments(filter);

        res.json({
            success: true,
            data: artists,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            total: count
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching artists',
            error: error.message
        });
    }
};

// Get single artist by ID
exports.getArtistById = async (req, res) => {
    try {
        const artist = await Artist.findById(req.params.id)
            .populate('genres', 'name color');

        if (!artist) {
            return res.status(404).json({
                success: false,
                message: 'Artist not found'
            });
        }

        // Get artist's songs
        const songs = await Song.find({ artist: artist._id })
            .populate('genre', 'name color')
            .limit(20)
            .sort({ playCount: -1 });

        res.json({
            success: true,
            data: {
                ...artist.toObject(),
                topSongs: songs
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching artist',
            error: error.message
        });
    }
};

// Search artists from JioSaavn API
exports.searchArtistsFromAPI = async (req, res) => {
    try {
        const { query, page = 1, limit = 20 } = req.query;

        if (!query) {
            return res.status(400).json({
                success: false,
                message: 'Search query is required'
            });
        }

        const results = await jiosaavnService.searchArtists(query, page, limit);

        res.json({
            success: true,
            data: results
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error searching artists',
            error: error.message
        });
    }
};

// Create artist
exports.createArtist = async (req, res) => {
    try {
        const artistData = req.body;
        const artist = await Artist.create(artistData);

        const populatedArtist = await Artist.findById(artist._id)
            .populate('genres', 'name color');

        res.status(201).json({
            success: true,
            message: 'Artist created successfully',
            data: populatedArtist
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating artist',
            error: error.message
        });
    }
};

// Update artist
exports.updateArtist = async (req, res) => {
    try {
        const artist = await Artist.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate('genres', 'name color');

        if (!artist) {
            return res.status(404).json({
                success: false,
                message: 'Artist not found'
            });
        }

        res.json({
            success: true,
            message: 'Artist updated successfully',
            data: artist
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating artist',
            error: error.message
        });
    }
};

// Delete artist
exports.deleteArtist = async (req, res) => {
    try {
        const artist = await Artist.findByIdAndDelete(req.params.id);

        if (!artist) {
            return res.status(404).json({
                success: false,
                message: 'Artist not found'
            });
        }

        // Note: You might want to handle songs by this artist
        // Either delete them or reassign to "Unknown Artist"

        res.json({
            success: true,
            message: 'Artist deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting artist',
            error: error.message
        });
    }
};

// Get artist's songs
exports.getArtistSongs = async (req, res) => {
    try {
        const { page = 1, limit = 20 } = req.query;

        const songs = await Song.find({ artist: req.params.id })
            .populate('artist', 'name imageUrl')
            .populate('genre', 'name color')
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ playCount: -1 });

        const count = await Song.countDocuments({ artist: req.params.id });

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
            message: 'Error fetching artist songs',
            error: error.message
        });
    }
};

// Follow/unfollow artist
exports.toggleFollowArtist = async (req, res) => {
    try {
        const { follow } = req.body; // true to follow, false to unfollow
        const artistId = req.params.id;

        const artist = await Artist.findById(artistId);
        if (!artist) {
            return res.status(404).json({
                success: false,
                message: 'Artist not found'
            });
        }

        if (follow) {
            artist.followers += 1;
        } else {
            artist.followers = Math.max(0, artist.followers - 1);
        }

        await artist.save();

        res.json({
            success: true,
            message: follow ? 'Artist followed' : 'Artist unfollowed',
            data: { followers: artist.followers }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error following/unfollowing artist',
            error: error.message
        });
    }
};
