const Song = require('../models/Song');
const Artist = require('../models/Artist');
const Genre = require('../models/Genre');
const jiosaavnService = require('../services/jiosaavnService');

/**
 * Song Controller
 * Handles all song-related operations
 */

// Get all songs from database
exports.getAllSongs = async (req, res) => {
    try {
        const { page = 1, limit = 20, genre, artist } = req.query;

        const filter = {};
        if (genre) filter.genre = genre;
        if (artist) filter.artist = artist;

        const songs = await Song.find(filter)
            .populate('artist', 'name imageUrl')
            .populate('genre', 'name color')
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });

        const count = await Song.countDocuments(filter);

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
            message: 'Error fetching songs',
            error: error.message
        });
    }
};

// Get single song by ID
exports.getSongById = async (req, res) => {
    try {
        const song = await Song.findById(req.params.id)
            .populate('artist', 'name imageUrl bio')
            .populate('genre', 'name color');

        if (!song) {
            return res.status(404).json({
                success: false,
                message: 'Song not found'
            });
        }

        // Increment play count
        song.playCount += 1;
        await song.save();

        res.json({
            success: true,
            data: song
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching song',
            error: error.message
        });
    }
};

// Search songs from JioSaavn API
exports.searchSongsFromAPI = async (req, res) => {
    try {
        const { query, page = 1, limit = 20 } = req.query;

        if (!query) {
            return res.status(400).json({
                success: false,
                message: 'Search query is required'
            });
        }

        const results = await jiosaavnService.searchSongs(query, page, limit);

        res.json({
            success: true,
            data: results
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error searching songs',
            error: error.message
        });
    }
};

// Add song to database from JioSaavn
exports.addSongFromJioSaavn = async (req, res) => {
    try {
        const { jiosaavnId } = req.body;

        if (!jiosaavnId) {
            return res.status(400).json({
                success: false,
                message: 'JioSaavn ID is required'
            });
        }

        // Check if song already exists
        const existingSong = await Song.findOne({ jiosaavnId });
        if (existingSong) {
            return res.json({
                success: true,
                message: 'Song already exists in database',
                data: existingSong
            });
        }

        // Get song details from JioSaavn
        const songData = await jiosaavnService.getSongById(jiosaavnId);

        // Create or get artist
        let artist = await Artist.findOne({
            name: songData.data[0]?.primaryArtists || 'Unknown Artist'
        });

        if (!artist) {
            artist = await Artist.create({
                name: songData.data[0]?.primaryArtists || 'Unknown Artist',
                jiosaavnId: songData.data[0]?.primaryArtistsId
            });
        }

        // Create or get genre
        let genre = null;
        if (songData.data[0]?.language) {
            genre = await Genre.findOne({ name: songData.data[0].language });
            if (!genre) {
                genre = await Genre.create({
                    name: songData.data[0].language,
                    description: `${songData.data[0].language} music`
                });
            }
        }

        // Create song
        const song = await Song.create({
            title: songData.data[0]?.name || songData.data[0]?.title,
            artist: artist._id,
            album: songData.data[0]?.album?.name,
            duration: songData.data[0]?.duration || 0,
            genre: genre?._id,
            releaseYear: songData.data[0]?.year,
            coverArtUrl: songData.data[0]?.image?.[2]?.link,
            audioUrl: songData.data[0]?.downloadUrl?.[4]?.link || songData.data[0]?.downloadUrl?.[0]?.link,
            jiosaavnId: jiosaavnId,
            language: songData.data[0]?.language,
            explicit: songData.data[0]?.explicitContent || false
        });

        const populatedSong = await Song.findById(song._id)
            .populate('artist', 'name imageUrl')
            .populate('genre', 'name color');

        res.status(201).json({
            success: true,
            message: 'Song added successfully',
            data: populatedSong
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error adding song',
            error: error.message
        });
    }
};

// Create custom song
exports.createSong = async (req, res) => {
    try {
        const songData = req.body;
        const song = await Song.create(songData);

        const populatedSong = await Song.findById(song._id)
            .populate('artist', 'name imageUrl')
            .populate('genre', 'name color');

        res.status(201).json({
            success: true,
            message: 'Song created successfully',
            data: populatedSong
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating song',
            error: error.message
        });
    }
};

// Update song
exports.updateSong = async (req, res) => {
    try {
        const song = await Song.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )
            .populate('artist', 'name imageUrl')
            .populate('genre', 'name color');

        if (!song) {
            return res.status(404).json({
                success: false,
                message: 'Song not found'
            });
        }

        res.json({
            success: true,
            message: 'Song updated successfully',
            data: song
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating song',
            error: error.message
        });
    }
};

// Delete song
exports.deleteSong = async (req, res) => {
    try {
        const song = await Song.findByIdAndDelete(req.params.id);

        if (!song) {
            return res.status(404).json({
                success: false,
                message: 'Song not found'
            });
        }

        res.json({
            success: true,
            message: 'Song deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting song',
            error: error.message
        });
    }
};

// Get trending songs from JioSaavn
exports.getTrendingSongs = async (req, res) => {
    try {
        const { language = 'hindi' } = req.query;
        const trending = await jiosaavnService.getTrendingSongs(language);

        res.json({
            success: true,
            data: trending
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching trending songs',
            error: error.message
        });
    }
};

// Like a song
exports.likeSong = async (req, res) => {
    try {
        const song = await Song.findById(req.params.id);

        if (!song) {
            return res.status(404).json({
                success: false,
                message: 'Song not found'
            });
        }

        song.likes += 1;
        await song.save();

        res.json({
            success: true,
            message: 'Song liked successfully',
            data: { likes: song.likes }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error liking song',
            error: error.message
        });
    }
};
