const axios = require('axios');

/**
 * JioSaavn API Service
 * This uses the unofficial JioSaavn API which is free and requires no authentication
 * API Base: https://saavn.me/
 */

const JIOSAAVN_BASE_URL = 'https://saavn.me';

class JioSaavnService {
    /**
     * Search for songs
     * @param {string} query - Search query
     * @param {number} page - Page number (default: 1)
     * @param {number} limit - Results per page (default: 20)
     */
    async searchSongs(query, page = 1, limit = 20) {
        try {
            const response = await axios.get(`${JIOSAAVN_BASE_URL}/search/songs`, {
                params: { query, page, limit }
            });
            return this.formatSongResults(response.data);
        } catch (error) {
            console.error('JioSaavn Search Error:', error.message);
            throw new Error('Failed to search songs');
        }
    }

    /**
     * Search for albums
     */
    async searchAlbums(query, page = 1, limit = 20) {
        try {
            const response = await axios.get(`${JIOSAAVN_BASE_URL}/search/albums`, {
                params: { query, page, limit }
            });
            return response.data;
        } catch (error) {
            console.error('JioSaavn Album Search Error:', error.message);
            throw new Error('Failed to search albums');
        }
    }

    /**
     * Search for artists
     */
    async searchArtists(query, page = 1, limit = 20) {
        try {
            const response = await axios.get(`${JIOSAAVN_BASE_URL}/search/artists`, {
                params: { query, page, limit }
            });
            return response.data;
        } catch (error) {
            console.error('JioSaavn Artist Search Error:', error.message);
            throw new Error('Failed to search artists');
        }
    }

    /**
     * Search for playlists
     */
    async searchPlaylists(query, page = 1, limit = 20) {
        try {
            const response = await axios.get(`${JIOSAAVN_BASE_URL}/search/playlists`, {
                params: { query, page, limit }
            });
            return response.data;
        } catch (error) {
            console.error('JioSaavn Playlist Search Error:', error.message);
            throw new Error('Failed to search playlists');
        }
    }

    /**
     * Get song details by ID
     */
    async getSongById(songId) {
        try {
            const response = await axios.get(`${JIOSAAVN_BASE_URL}/songs`, {
                params: { id: songId }
            });
            return response.data;
        } catch (error) {
            console.error('JioSaavn Get Song Error:', error.message);
            throw new Error('Failed to get song details');
        }
    }

    /**
     * Get album details by ID
     */
    async getAlbumById(albumId) {
        try {
            const response = await axios.get(`${JIOSAAVN_BASE_URL}/albums`, {
                params: { id: albumId }
            });
            return response.data;
        } catch (error) {
            console.error('JioSaavn Get Album Error:', error.message);
            throw new Error('Failed to get album details');
        }
    }

    /**
     * Get artist details by ID
     */
    async getArtistById(artistId) {
        try {
            const response = await axios.get(`${JIOSAAVN_BASE_URL}/artists`, {
                params: { id: artistId }
            });
            return response.data;
        } catch (error) {
            console.error('JioSaavn Get Artist Error:', error.message);
            throw new Error('Failed to get artist details');
        }
    }

    /**
     * Get playlist details by ID
     */
    async getPlaylistById(playlistId) {
        try {
            const response = await axios.get(`${JIOSAAVN_BASE_URL}/playlists`, {
                params: { id: playlistId }
            });
            return response.data;
        } catch (error) {
            console.error('JioSaavn Get Playlist Error:', error.message);
            throw new Error('Failed to get playlist details');
        }
    }

    /**
     * Get trending songs
     */
    async getTrendingSongs(language = 'hindi') {
        try {
            const response = await axios.get(`${JIOSAAVN_BASE_URL}/modules`, {
                params: { language }
            });
            return response.data;
        } catch (error) {
            console.error('JioSaavn Trending Error:', error.message);
            throw new Error('Failed to get trending songs');
        }
    }

    /**
     * Get song recommendations
     */
    async getRecommendations(songId, limit = 10) {
        try {
            const response = await axios.get(`${JIOSAAVN_BASE_URL}/songs/${songId}/suggestions`, {
                params: { limit }
            });
            return response.data;
        } catch (error) {
            console.error('JioSaavn Recommendations Error:', error.message);
            throw new Error('Failed to get recommendations');
        }
    }

    /**
     * Format song results to match our database schema
     */
    formatSongResults(data) {
        if (!data || !data.data || !data.data.results) {
            return { results: [], total: 0 };
        }

        const songs = data.data.results.map(song => ({
            jiosaavnId: song.id,
            title: song.name || song.title,
            artist: song.primaryArtists || song.artists?.primary?.[0]?.name || 'Unknown Artist',
            album: song.album?.name || song.albumName || 'Unknown Album',
            duration: song.duration || 0,
            releaseYear: song.year,
            coverArtUrl: song.image?.[2]?.link || song.image || '',
            audioUrl: song.downloadUrl?.[4]?.link || song.downloadUrl?.[0]?.link || '',
            language: song.language || 'Unknown',
            explicit: song.explicitContent || false,
            playCount: song.playCount || 0
        }));

        return {
            results: songs,
            total: data.data.total || songs.length
        };
    }
}

module.exports = new JioSaavnService();
