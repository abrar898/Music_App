const Playlist = require('../models/Playlist');
const Song = require('../models/Song');

/**
 * Playlist Controller
 * Handles all playlist-related operations
 */

// Get all playlists
exports.getAllPlaylists = async (req, res) => {
    try {
        const { page = 1, limit = 20, isPublic } = req.query;

        const filter = {};
        if (isPublic !== undefined) filter.isPublic = isPublic === 'true';

        const playlists = await Playlist.find(filter)
            .populate({
                path: 'songs.song',
                populate: [
                    { path: 'artist', select: 'name imageUrl' },
                    { path: 'genre', select: 'name color' }
                ]
            })
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });

        const count = await Playlist.countDocuments(filter);

        res.json({
            success: true,
            data: playlists,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            total: count
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching playlists',
            error: error.message
        });
    }
};

// Get single playlist by ID
exports.getPlaylistById = async (req, res) => {
    try {
        const playlist = await Playlist.findById(req.params.id)
            .populate({
                path: 'songs.song',
                populate: [
                    { path: 'artist', select: 'name imageUrl' },
                    { path: 'genre', select: 'name color' }
                ]
            });

        if (!playlist) {
            return res.status(404).json({
                success: false,
                message: 'Playlist not found'
            });
        }

        res.json({
            success: true,
            data: playlist
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching playlist',
            error: error.message
        });
    }
};

// Create new playlist
exports.createPlaylist = async (req, res) => {
    try {
        const { name, description, coverImageUrl, creator, isPublic, collaborative } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: 'Playlist name is required'
            });
        }

        const playlist = await Playlist.create({
            name,
            description,
            coverImageUrl,
            creator: creator || 'User',
            isPublic: isPublic !== undefined ? isPublic : true,
            collaborative: collaborative || false
        });

        res.status(201).json({
            success: true,
            message: 'Playlist created successfully',
            data: playlist
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating playlist',
            error: error.message
        });
    }
};

// Update playlist
exports.updatePlaylist = async (req, res) => {
    try {
        const { name, description, coverImageUrl, isPublic, collaborative } = req.body;

        const playlist = await Playlist.findByIdAndUpdate(
            req.params.id,
            { name, description, coverImageUrl, isPublic, collaborative },
            { new: true, runValidators: true }
        );

        if (!playlist) {
            return res.status(404).json({
                success: false,
                message: 'Playlist not found'
            });
        }

        res.json({
            success: true,
            message: 'Playlist updated successfully',
            data: playlist
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating playlist',
            error: error.message
        });
    }
};

// Delete playlist
exports.deletePlaylist = async (req, res) => {
    try {
        const playlist = await Playlist.findByIdAndDelete(req.params.id);

        if (!playlist) {
            return res.status(404).json({
                success: false,
                message: 'Playlist not found'
            });
        }

        res.json({
            success: true,
            message: 'Playlist deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting playlist',
            error: error.message
        });
    }
};

// Add song to playlist
exports.addSongToPlaylist = async (req, res) => {
    try {
        const { songId } = req.body;
        const playlistId = req.params.id;

        if (!songId) {
            return res.status(400).json({
                success: false,
                message: 'Song ID is required'
            });
        }

        // Check if song exists
        const song = await Song.findById(songId);
        if (!song) {
            return res.status(404).json({
                success: false,
                message: 'Song not found'
            });
        }

        // Find playlist
        const playlist = await Playlist.findById(playlistId);
        if (!playlist) {
            return res.status(404).json({
                success: false,
                message: 'Playlist not found'
            });
        }

        // Check if song already in playlist
        const songExists = playlist.songs.some(
            item => item.song.toString() === songId
        );

        if (songExists) {
            return res.status(400).json({
                success: false,
                message: 'Song already in playlist'
            });
        }

        // Add song to playlist
        playlist.songs.push({
            song: songId,
            addedAt: new Date()
        });

        await playlist.save();

        // Populate and return updated playlist
        const updatedPlaylist = await Playlist.findById(playlistId)
            .populate({
                path: 'songs.song',
                populate: [
                    { path: 'artist', select: 'name imageUrl' },
                    { path: 'genre', select: 'name color' }
                ]
            });

        res.json({
            success: true,
            message: 'Song added to playlist successfully',
            data: updatedPlaylist
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error adding song to playlist',
            error: error.message
        });
    }
};

// Remove song from playlist
exports.removeSongFromPlaylist = async (req, res) => {
    try {
        const { songId } = req.body;
        const playlistId = req.params.id;

        if (!songId) {
            return res.status(400).json({
                success: false,
                message: 'Song ID is required'
            });
        }

        const playlist = await Playlist.findById(playlistId);
        if (!playlist) {
            return res.status(404).json({
                success: false,
                message: 'Playlist not found'
            });
        }

        // Remove song from playlist
        playlist.songs = playlist.songs.filter(
            item => item.song.toString() !== songId
        );

        await playlist.save();

        // Populate and return updated playlist
        const updatedPlaylist = await Playlist.findById(playlistId)
            .populate({
                path: 'songs.song',
                populate: [
                    { path: 'artist', select: 'name imageUrl' },
                    { path: 'genre', select: 'name color' }
                ]
            });

        res.json({
            success: true,
            message: 'Song removed from playlist successfully',
            data: updatedPlaylist
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error removing song from playlist',
            error: error.message
        });
    }
};

// Reorder songs in playlist
exports.reorderPlaylistSongs = async (req, res) => {
    try {
        const { songIds } = req.body; // Array of song IDs in new order
        const playlistId = req.params.id;

        if (!Array.isArray(songIds)) {
            return res.status(400).json({
                success: false,
                message: 'songIds must be an array'
            });
        }

        const playlist = await Playlist.findById(playlistId);
        if (!playlist) {
            return res.status(404).json({
                success: false,
                message: 'Playlist not found'
            });
        }

        // Create new songs array with reordered items
        const reorderedSongs = songIds.map(songId => {
            const existingSong = playlist.songs.find(
                item => item.song.toString() === songId
            );
            return existingSong || { song: songId, addedAt: new Date() };
        });

        playlist.songs = reorderedSongs;
        await playlist.save();

        const updatedPlaylist = await Playlist.findById(playlistId)
            .populate({
                path: 'songs.song',
                populate: [
                    { path: 'artist', select: 'name imageUrl' },
                    { path: 'genre', select: 'name color' }
                ]
            });

        res.json({
            success: true,
            message: 'Playlist reordered successfully',
            data: updatedPlaylist
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error reordering playlist',
            error: error.message
        });
    }
};

// Follow/unfollow playlist
exports.toggleFollowPlaylist = async (req, res) => {
    try {
        const { follow } = req.body; // true to follow, false to unfollow
        const playlistId = req.params.id;

        const playlist = await Playlist.findById(playlistId);
        if (!playlist) {
            return res.status(404).json({
                success: false,
                message: 'Playlist not found'
            });
        }

        if (follow) {
            playlist.followers += 1;
        } else {
            playlist.followers = Math.max(0, playlist.followers - 1);
        }

        await playlist.save();

        res.json({
            success: true,
            message: follow ? 'Playlist followed' : 'Playlist unfollowed',
            data: { followers: playlist.followers }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error following/unfollowing playlist',
            error: error.message
        });
    }
};
