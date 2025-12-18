/**
 * Example API Client for Music App Backend
 * This file demonstrates how to integrate the backend API with your frontend
 */

const API_BASE_URL = 'http://localhost:5000/api';

// ============================================
// SONG OPERATIONS
// ============================================

/**
 * Search songs from JioSaavn API
 */
async function searchSongs(query, page = 1, limit = 10) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/songs/search?query=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
        );
        const data = await response.json();

        if (data.success) {
            console.log('Search Results:', data.data);
            return data.data;
        } else {
            console.error('Search failed:', data.message);
            return null;
        }
    } catch (error) {
        console.error('Error searching songs:', error);
        return null;
    }
}

/**
 * Add a song from JioSaavn to the database
 */
async function addSongFromJioSaavn(jiosaavnId) {
    try {
        const response = await fetch(`${API_BASE_URL}/songs/add-from-jiosaavn`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ jiosaavnId })
        });

        const data = await response.json();

        if (data.success) {
            console.log('Song added to database:', data.data);
            return data.data;
        } else {
            console.error('Failed to add song:', data.message);
            return null;
        }
    } catch (error) {
        console.error('Error adding song:', error);
        return null;
    }
}

/**
 * Get all songs from database
 */
async function getAllSongs(page = 1, limit = 20) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/songs?page=${page}&limit=${limit}`
        );
        const data = await response.json();

        if (data.success) {
            console.log(`Found ${data.total} songs:`, data.data);
            return data.data;
        }
    } catch (error) {
        console.error('Error getting songs:', error);
        return [];
    }
}

/**
 * Get trending songs
 */
async function getTrendingSongs(language = 'english') {
    try {
        const response = await fetch(
            `${API_BASE_URL}/songs/trending?language=${language}`
        );
        const data = await response.json();

        if (data.success) {
            console.log('Trending songs:', data.data);
            return data.data;
        }
    } catch (error) {
        console.error('Error getting trending songs:', error);
        return null;
    }
}

/**
 * Like a song
 */
async function likeSong(songId) {
    try {
        const response = await fetch(`${API_BASE_URL}/songs/${songId}/like`, {
            method: 'POST'
        });
        const data = await response.json();

        if (data.success) {
            console.log('Song liked! Total likes:', data.data.likes);
            return data.data;
        }
    } catch (error) {
        console.error('Error liking song:', error);
        return null;
    }
}

// ============================================
// PLAYLIST OPERATIONS
// ============================================

/**
 * Create a new playlist
 */
async function createPlaylist(name, description, creator = 'User') {
    try {
        const response = await fetch(`${API_BASE_URL}/playlists`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                description,
                creator,
                isPublic: true
            })
        });

        const data = await response.json();

        if (data.success) {
            console.log('Playlist created:', data.data);
            return data.data;
        }
    } catch (error) {
        console.error('Error creating playlist:', error);
        return null;
    }
}

/**
 * Get all playlists
 */
async function getAllPlaylists() {
    try {
        const response = await fetch(`${API_BASE_URL}/playlists`);
        const data = await response.json();

        if (data.success) {
            console.log(`Found ${data.total} playlists:`, data.data);
            return data.data;
        }
    } catch (error) {
        console.error('Error getting playlists:', error);
        return [];
    }
}

/**
 * Add a song to a playlist
 */
async function addSongToPlaylist(playlistId, songId) {
    try {
        const response = await fetch(`${API_BASE_URL}/playlists/${playlistId}/songs`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ songId })
        });

        const data = await response.json();

        if (data.success) {
            console.log('Song added to playlist:', data.data);
            return data.data;
        } else {
            console.error('Failed to add song:', data.message);
            return null;
        }
    } catch (error) {
        console.error('Error adding song to playlist:', error);
        return null;
    }
}

/**
 * Remove a song from a playlist
 */
async function removeSongFromPlaylist(playlistId, songId) {
    try {
        const response = await fetch(`${API_BASE_URL}/playlists/${playlistId}/songs`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ songId })
        });

        const data = await response.json();

        if (data.success) {
            console.log('Song removed from playlist');
            return data.data;
        }
    } catch (error) {
        console.error('Error removing song:', error);
        return null;
    }
}

// ============================================
// ARTIST OPERATIONS
// ============================================

/**
 * Search artists from JioSaavn
 */
async function searchArtists(query) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/artists/search?query=${encodeURIComponent(query)}`
        );
        const data = await response.json();

        if (data.success) {
            console.log('Artist search results:', data.data);
            return data.data;
        }
    } catch (error) {
        console.error('Error searching artists:', error);
        return null;
    }
}

/**
 * Get all artists from database
 */
async function getAllArtists() {
    try {
        const response = await fetch(`${API_BASE_URL}/artists`);
        const data = await response.json();

        if (data.success) {
            console.log(`Found ${data.total} artists:`, data.data);
            return data.data;
        }
    } catch (error) {
        console.error('Error getting artists:', error);
        return [];
    }
}

/**
 * Get artist's songs
 */
async function getArtistSongs(artistId) {
    try {
        const response = await fetch(`${API_BASE_URL}/artists/${artistId}/songs`);
        const data = await response.json();

        if (data.success) {
            console.log('Artist songs:', data.data);
            return data.data;
        }
    } catch (error) {
        console.error('Error getting artist songs:', error);
        return [];
    }
}

// ============================================
// GENRE OPERATIONS
// ============================================

/**
 * Get all genres
 */
async function getAllGenres() {
    try {
        const response = await fetch(`${API_BASE_URL}/genres`);
        const data = await response.json();

        if (data.success) {
            console.log(`Found ${data.total} genres:`, data.data);
            return data.data;
        }
    } catch (error) {
        console.error('Error getting genres:', error);
        return [];
    }
}

/**
 * Get songs by genre
 */
async function getSongsByGenre(genreId) {
    try {
        const response = await fetch(`${API_BASE_URL}/genres/${genreId}/songs`);
        const data = await response.json();

        if (data.success) {
            console.log('Genre songs:', data.data);
            return data.data;
        }
    } catch (error) {
        console.error('Error getting genre songs:', error);
        return [];
    }
}

// ============================================
// EXAMPLE USAGE
// ============================================

async function exampleWorkflow() {
    console.log('🎵 Starting Music App API Example Workflow...\n');

    // 1. Search for songs
    console.log('1️⃣ Searching for "shape of you"...');
    const searchResults = await searchSongs('shape of you', 1, 5);

    if (searchResults && searchResults.results && searchResults.results.length > 0) {
        // 2. Add first song to database
        console.log('\n2️⃣ Adding first song to database...');
        const firstSong = searchResults.results[0];
        const addedSong = await addSongFromJioSaavn(firstSong.jiosaavnId);

        if (addedSong) {
            // 3. Create a playlist
            console.log('\n3️⃣ Creating a new playlist...');
            const playlist = await createPlaylist(
                'My Favorite Songs',
                'A collection of my favorite tracks',
                'ExampleUser'
            );

            if (playlist) {
                // 4. Add song to playlist
                console.log('\n4️⃣ Adding song to playlist...');
                await addSongToPlaylist(playlist._id, addedSong._id);
            }
        }
    }

    // 5. Get all genres
    console.log('\n5️⃣ Getting all genres...');
    await getAllGenres();

    // 6. Get trending songs
    console.log('\n6️⃣ Getting trending songs...');
    await getTrendingSongs('english');

    console.log('\n✅ Example workflow completed!');
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        // Songs
        searchSongs,
        addSongFromJioSaavn,
        getAllSongs,
        getTrendingSongs,
        likeSong,

        // Playlists
        createPlaylist,
        getAllPlaylists,
        addSongToPlaylist,
        removeSongFromPlaylist,

        // Artists
        searchArtists,
        getAllArtists,
        getArtistSongs,

        // Genres
        getAllGenres,
        getSongsByGenre,

        // Example
        exampleWorkflow
    };
}

// Uncomment to run the example workflow
// exampleWorkflow();
