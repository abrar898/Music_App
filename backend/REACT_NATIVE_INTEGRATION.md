# 📱 React Native Integration Guide

This guide shows you how to integrate the Music App backend with your React Native application.

## 🔗 API Configuration

### Step 1: Create API Configuration File

Create a file `config/api.js` in your React Native project:

```javascript
// config/api.js
import { Platform } from 'react-native';

// Get the correct base URL based on platform
const getBaseUrl = () => {
  if (__DEV__) {
    // Development mode
    if (Platform.OS === 'android') {
      // Android emulator
      return 'http://10.0.2.2:5000/api';
    } else if (Platform.OS === 'ios') {
      // iOS simulator
      return 'http://localhost:5000/api';
    } else {
      // Physical device - replace with your computer's IP
      return 'http://192.168.1.XXX:5000/api';
    }
  } else {
    // Production mode - use your deployed backend URL
    return 'https://your-production-api.com/api';
  }
};

export const API_BASE_URL = getBaseUrl();

export const API_ENDPOINTS = {
  // Songs
  SONGS: '/songs',
  SONGS_SEARCH: '/songs/search',
  SONGS_TRENDING: '/songs/trending',
  SONGS_ADD_FROM_JIOSAAVN: '/songs/add-from-jiosaavn',
  
  // Playlists
  PLAYLISTS: '/playlists',
  
  // Artists
  ARTISTS: '/artists',
  ARTISTS_SEARCH: '/artists/search',
  
  // Genres
  GENRES: '/genres',
  
  // Health
  HEALTH: '/health'
};
```

### Step 2: Create API Service

Create `services/musicApi.js`:

```javascript
// services/musicApi.js
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

class MusicApiService {
  // Helper method for making requests
  async request(endpoint, options = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      return data;
    } catch (error) {
      console.error('API Request Error:', error);
      throw error;
    }
  }

  // ============================================
  // SONG METHODS
  // ============================================

  async searchSongs(query, page = 1, limit = 20) {
    return this.request(
      `${API_ENDPOINTS.SONGS_SEARCH}?query=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
    );
  }

  async getTrendingSongs(language = 'english') {
    return this.request(`${API_ENDPOINTS.SONGS_TRENDING}?language=${language}`);
  }

  async getAllSongs(page = 1, limit = 20) {
    return this.request(`${API_ENDPOINTS.SONGS}?page=${page}&limit=${limit}`);
  }

  async getSongById(songId) {
    return this.request(`${API_ENDPOINTS.SONGS}/${songId}`);
  }

  async addSongFromJioSaavn(jiosaavnId) {
    return this.request(API_ENDPOINTS.SONGS_ADD_FROM_JIOSAAVN, {
      method: 'POST',
      body: JSON.stringify({ jiosaavnId }),
    });
  }

  async likeSong(songId) {
    return this.request(`${API_ENDPOINTS.SONGS}/${songId}/like`, {
      method: 'POST',
    });
  }

  // ============================================
  // PLAYLIST METHODS
  // ============================================

  async getAllPlaylists(page = 1, limit = 20) {
    return this.request(`${API_ENDPOINTS.PLAYLISTS}?page=${page}&limit=${limit}`);
  }

  async getPlaylistById(playlistId) {
    return this.request(`${API_ENDPOINTS.PLAYLISTS}/${playlistId}`);
  }

  async createPlaylist(playlistData) {
    return this.request(API_ENDPOINTS.PLAYLISTS, {
      method: 'POST',
      body: JSON.stringify(playlistData),
    });
  }

  async updatePlaylist(playlistId, playlistData) {
    return this.request(`${API_ENDPOINTS.PLAYLISTS}/${playlistId}`, {
      method: 'PUT',
      body: JSON.stringify(playlistData),
    });
  }

  async deletePlaylist(playlistId) {
    return this.request(`${API_ENDPOINTS.PLAYLISTS}/${playlistId}`, {
      method: 'DELETE',
    });
  }

  async addSongToPlaylist(playlistId, songId) {
    return this.request(`${API_ENDPOINTS.PLAYLISTS}/${playlistId}/songs`, {
      method: 'POST',
      body: JSON.stringify({ songId }),
    });
  }

  async removeSongFromPlaylist(playlistId, songId) {
    return this.request(`${API_ENDPOINTS.PLAYLISTS}/${playlistId}/songs`, {
      method: 'DELETE',
      body: JSON.stringify({ songId }),
    });
  }

  async followPlaylist(playlistId, follow = true) {
    return this.request(`${API_ENDPOINTS.PLAYLISTS}/${playlistId}/follow`, {
      method: 'POST',
      body: JSON.stringify({ follow }),
    });
  }

  // ============================================
  // ARTIST METHODS
  // ============================================

  async searchArtists(query, page = 1, limit = 20) {
    return this.request(
      `${API_ENDPOINTS.ARTISTS_SEARCH}?query=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
    );
  }

  async getAllArtists(page = 1, limit = 20) {
    return this.request(`${API_ENDPOINTS.ARTISTS}?page=${page}&limit=${limit}`);
  }

  async getArtistById(artistId) {
    return this.request(`${API_ENDPOINTS.ARTISTS}/${artistId}`);
  }

  async getArtistSongs(artistId, page = 1, limit = 20) {
    return this.request(`${API_ENDPOINTS.ARTISTS}/${artistId}/songs?page=${page}&limit=${limit}`);
  }

  async followArtist(artistId, follow = true) {
    return this.request(`${API_ENDPOINTS.ARTISTS}/${artistId}/follow`, {
      method: 'POST',
      body: JSON.stringify({ follow }),
    });
  }

  // ============================================
  // GENRE METHODS
  // ============================================

  async getAllGenres() {
    return this.request(API_ENDPOINTS.GENRES);
  }

  async getGenreById(genreId) {
    return this.request(`${API_ENDPOINTS.GENRES}/${genreId}`);
  }

  async getGenreSongs(genreId, page = 1, limit = 20) {
    return this.request(`${API_ENDPOINTS.GENRES}/${genreId}/songs?page=${page}&limit=${limit}`);
  }

  // ============================================
  // HEALTH CHECK
  // ============================================

  async healthCheck() {
    return this.request(API_ENDPOINTS.HEALTH);
  }
}

export default new MusicApiService();
```

## 📋 Usage Examples in React Native Components

### Example 1: Search Screen

```javascript
// screens/SearchScreen.js
import React, { useState } from 'react';
import { View, TextInput, FlatList, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import musicApi from '../services/musicApi';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await musicApi.searchSongs(query);
      if (response.success) {
        setResults(response.data.results);
      }
    } catch (error) {
      console.error('Search error:', error);
      alert('Failed to search songs');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSong = async (song) => {
    try {
      const response = await musicApi.addSongFromJioSaavn(song.jiosaavnId);
      if (response.success) {
        alert('Song added to library!');
      }
    } catch (error) {
      console.error('Add song error:', error);
      alert('Failed to add song');
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        style={{ 
          borderWidth: 1, 
          borderColor: '#ccc', 
          padding: 10, 
          borderRadius: 8,
          marginBottom: 10 
        }}
        placeholder="Search for songs..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={handleSearch}
      />

      {loading && <ActivityIndicator size="large" />}

      <FlatList
        data={results}
        keyExtractor={(item, index) => `${item.jiosaavnId}-${index}`}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={{ padding: 15, borderBottomWidth: 1, borderColor: '#eee' }}
            onPress={() => handleAddSong(item)}
          >
            <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{item.title}</Text>
            <Text style={{ color: '#666' }}>{item.artist}</Text>
            <Text style={{ color: '#999', fontSize: 12 }}>{item.album}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
```

### Example 2: Playlist Management

```javascript
// screens/PlaylistScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import musicApi from '../services/musicApi';

export default function PlaylistScreen({ navigation }) {
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPlaylists();
  }, []);

  const loadPlaylists = async () => {
    try {
      const response = await musicApi.getAllPlaylists();
      if (response.success) {
        setPlaylists(response.data);
      }
    } catch (error) {
      console.error('Load playlists error:', error);
    } finally {
      setLoading(false);
    }
  };

  const createPlaylist = async () => {
    Alert.prompt(
      'New Playlist',
      'Enter playlist name',
      async (name) => {
        if (!name) return;
        
        try {
          const response = await musicApi.createPlaylist({
            name,
            description: '',
            creator: 'User',
            isPublic: true
          });
          
          if (response.success) {
            loadPlaylists();
            Alert.alert('Success', 'Playlist created!');
          }
        } catch (error) {
          Alert.alert('Error', 'Failed to create playlist');
        }
      }
    );
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TouchableOpacity 
        style={{ 
          backgroundColor: '#1DB954', 
          padding: 15, 
          borderRadius: 8,
          marginBottom: 20 
        }}
        onPress={createPlaylist}
      >
        <Text style={{ color: 'white', textAlign: 'center', fontWeight: 'bold' }}>
          Create New Playlist
        </Text>
      </TouchableOpacity>

      <FlatList
        data={playlists}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ padding: 15, borderBottomWidth: 1, borderColor: '#eee' }}
            onPress={() => navigation.navigate('PlaylistDetail', { playlist: item })}
          >
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.name}</Text>
            <Text style={{ color: '#666' }}>{item.songCount} songs</Text>
            <Text style={{ color: '#999' }}>By {item.creator}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
```

### Example 3: Genre Browse Screen

```javascript
// screens/GenreScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import musicApi from '../services/musicApi';

export default function GenreScreen({ navigation }) {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    loadGenres();
  }, []);

  const loadGenres = async () => {
    try {
      const response = await musicApi.getAllGenres();
      if (response.success) {
        setGenres(response.data);
      }
    } catch (error) {
      console.error('Load genres error:', error);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        Browse by Genre
      </Text>
      
      <FlatList
        data={genres}
        numColumns={2}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              flex: 1,
              margin: 5,
              padding: 20,
              backgroundColor: item.color,
              borderRadius: 10,
              height: 100,
              justifyContent: 'center'
            }}
            onPress={() => navigation.navigate('GenreSongs', { genre: item })}
          >
            <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>
              {item.name}
            </Text>
            <Text style={{ color: 'white', opacity: 0.8 }}>
              Popularity: {item.popularity}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
```

## 🎵 Using Expo AV for Audio Playback

```javascript
// components/AudioPlayer.js
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Audio } from 'expo-av';
import musicApi from '../services/musicApi';

export default function AudioPlayer({ song }) {
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  const playSound = async () => {
    if (sound) {
      await sound.playAsync();
      setIsPlaying(true);
    } else {
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: song.audioUrl },
        { shouldPlay: true }
      );
      setSound(newSound);
      setIsPlaying(true);

      // Track play count
      await musicApi.getSongById(song._id);
    }
  };

  const pauseSound = async () => {
    if (sound) {
      await sound.pauseAsync();
      setIsPlaying(false);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{song.title}</Text>
      <Text style={{ color: '#666' }}>{song.artist.name}</Text>
      
      <TouchableOpacity
        style={{
          backgroundColor: '#1DB954',
          padding: 15,
          borderRadius: 50,
          marginTop: 20
        }}
        onPress={isPlaying ? pauseSound : playSound}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>
          {isPlaying ? '⏸ Pause' : '▶ Play'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
```

## 🔧 Testing the Connection

Create a test screen to verify backend connectivity:

```javascript
// screens/TestConnectionScreen.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import musicApi from '../services/musicApi';

export default function TestConnectionScreen() {
  const [result, setResult] = useState('');

  const testConnection = async () => {
    try {
      const response = await musicApi.healthCheck();
      setResult(JSON.stringify(response, null, 2));
    } catch (error) {
      setResult(`Error: ${error.message}`);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TouchableOpacity
        style={{ backgroundColor: '#1DB954', padding: 15, borderRadius: 8 }}
        onPress={testConnection}
      >
        <Text style={{ color: 'white', textAlign: 'center', fontWeight: 'bold' }}>
          Test Backend Connection
        </Text>
      </TouchableOpacity>

      <ScrollView style={{ marginTop: 20, backgroundColor: '#f5f5f5', padding: 10 }}>
        <Text>{result}</Text>
      </ScrollView>
    </View>
  );
}
```

## 📱 Finding Your Computer's IP Address

### macOS/Linux:
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

### Windows:
```bash
ipconfig
```

Look for your local IP address (usually starts with 192.168.x.x or 10.x.x.x)

## ✅ Checklist

- [ ] Backend server is running (`npm run dev`)
- [ ] MongoDB is running and seeded
- [ ] API configuration file created
- [ ] API service file created
- [ ] Correct IP address set for physical device testing
- [ ] Test connection screen shows successful response
- [ ] Songs can be searched and played
- [ ] Playlists can be created and managed

---

**Happy Coding! 🎵📱**
