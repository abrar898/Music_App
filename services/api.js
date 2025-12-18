import axios from 'axios';
import { Platform } from 'react-native';

// Use localhost for iOS simulator, 10.0.2.2 for Android emulator
// For physical device, use your computer's IP address
const BASE_URL = 'http://192.168.18.46:5000/api';

const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const songService = {
    getAllSongs: () => api.get('/songs'),
    getTrending: () => api.get('/songs/trending'),
    search: (query) => api.get(`/songs/search?query=${query}`),
    getByGenre: (genreId) => api.get(`/songs/genre/${genreId}`),
};

export const genreService = {
    getAllGenres: () => api.get('/genres'),
};

export const playlistService = {
    getAll: () => api.get('/playlists'),
    create: (data) => api.post('/playlists', data),
    addSong: (playlistId, songId) => api.post(`/playlists/${playlistId}/songs`, { songId }),
    getById: (id) => api.get(`/playlists/${id}`),
};

export default api;
