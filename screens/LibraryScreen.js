import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Image,
  ActivityIndicator,
  Alert,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES } from '../constants/theme';
import { playlistService, songService } from '../services/api';
import { usePlayer } from '../context/PlayerContext';

export default function LibraryScreen() {
  const navigation = useNavigation();
  const { playSong, currentSong, isPlaying } = usePlayer();

  const [playlists, setPlaylists] = useState([]);
  const [allSongs, setAllSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');

  const [addToPlaylistModalVisible, setAddToPlaylistModalVisible] = useState(false);
  const [selectedSongToAdd, setSelectedSongToAdd] = useState(null);

  useEffect(() => {
    fetchLibraryData();
  }, []);

  const fetchLibraryData = async () => {
    try {
      const [playlistRes, songsRes] = await Promise.all([
        playlistService.getAll(),
        songService.getAllSongs()
      ]);
      setPlaylists(playlistRes.data.data);
      setAllSongs(songsRes.data.data);
    } catch (error) {
      console.error('Error fetching library:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePlaylist = async () => {
    if (!newPlaylistName.trim()) return;

    try {
      const res = await playlistService.create({ name: newPlaylistName, description: 'My custom playlist' });
      setPlaylists([...playlists, res.data.data]);
      setModalVisible(false);
      setNewPlaylistName('');
      Alert.alert('Success', 'Playlist created!');
    } catch (error) {
      console.error('Error creating playlist:', error);
      Alert.alert('Error', 'Failed to create playlist');
    }
  };

  const openAddToPlaylistModal = (song) => {
    setSelectedSongToAdd(song);
    setAddToPlaylistModalVisible(true);
  };

  const saveSongToPlaylist = async (playlistId) => {
    try {
      await playlistService.addSong(playlistId, selectedSongToAdd._id);
      Alert.alert('Success', 'Song added to playlist!');
      setAddToPlaylistModalVisible(false);
      setSelectedSongToAdd(null);
      // Refresh playlists to update song counts
      const playlistRes = await playlistService.getAll();
      setPlaylists(playlistRes.data.data);
    } catch (error) {
      console.error('Error adding song to playlist:', error);
      Alert.alert('Error', 'Failed to add song to playlist');
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#1a1a2e', '#16213e', '#0f3460']}
        style={styles.gradient}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Library</Text>
            <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.headerAddButton}>
              <Ionicons name="add" size={28} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Playlists Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Playlists</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.playlistScroll}>
              <TouchableOpacity
                style={styles.createPlaylistCard}
                onPress={() => setModalVisible(true)}
              >
                <LinearGradient
                  colors={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']}
                  style={styles.createPlaylistGradient}
                >
                  <Ionicons name="add" size={40} color="#FFFFFF" />
                  <Text style={styles.createPlaylistText}>New Playlist</Text>
                </LinearGradient>
              </TouchableOpacity>

              {playlists.map((playlist) => (
                <TouchableOpacity
                  key={playlist._id}
                  style={styles.playlistCard}
                // onPress={() => navigation.navigate('PlaylistDetail', { playlist })}
                >
                  <LinearGradient
                    colors={[COLORS.primary, COLORS.secondary]}
                    style={styles.playlistImageContainer}
                  >
                    <Ionicons name="musical-notes" size={40} color="#FFFFFF" />
                  </LinearGradient>
                  <Text style={styles.playlistName} numberOfLines={1}>{playlist.name}</Text>
                  <Text style={styles.playlistCount}>{playlist.songs?.length || 0} songs</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* All Songs Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>All Songs</Text>
            {allSongs.map((song) => (
              <View key={song._id} style={styles.songItemContainer}>
                <TouchableOpacity
                  style={styles.songItem}
                  onPress={() => {
                    playSong(song, allSongs);
                    navigation.navigate('Player');
                  }}
                >
                  <Image source={{ uri: song.coverArtUrl }} style={styles.songImage} />
                  <View style={styles.songInfo}>
                    <Text style={styles.songTitle} numberOfLines={1}>
                      {song.title}
                    </Text>
                    <Text style={styles.songArtist} numberOfLines={1}>
                      {song.artist.name}
                    </Text>
                  </View>
                </TouchableOpacity>
                <View style={styles.songActions}>
                  <TouchableOpacity onPress={() => openAddToPlaylistModal(song)} style={styles.actionButton}>
                    <Ionicons name="add-circle-outline" size={24} color="#B0B0B0" />
                  </TouchableOpacity>
                  <View style={[styles.playButtonSmall, currentSong?._id === song._id && styles.activePlayButton]}>
                    <Ionicons
                      name={currentSong?._id === song._id && isPlaying ? 'pause' : 'play'}
                      size={18}
                      color={COLORS.white}
                    />
                  </View>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Create Playlist Modal */}
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalTitle}>Create New Playlist</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Playlist Name"
                  placeholderTextColor="#808080"
                  value={newPlaylistName}
                  onChangeText={setNewPlaylistName}
                  autoFocus={true}
                />
              </View>
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.buttonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.createButton]}
                  onPress={handleCreatePlaylist}
                >
                  <Text style={styles.buttonText}>Create</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Add to Playlist Modal */}
        <Modal
          animationType="fade"
          transparent={true}
          visible={addToPlaylistModalVisible}
          onRequestClose={() => setAddToPlaylistModalVisible(false)}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalTitle}>Add to Playlist</Text>
              <ScrollView style={styles.playlistListModal} showsVerticalScrollIndicator={false}>
                {playlists.length === 0 ? (
                  <Text style={styles.emptyText}>No playlists found. Create one first!</Text>
                ) : (
                  playlists.map((playlist) => (
                    <TouchableOpacity
                      key={playlist._id}
                      style={styles.modalPlaylistItem}
                      onPress={() => saveSongToPlaylist(playlist._id)}
                    >
                      <View style={styles.modalPlaylistIcon}>
                        <Ionicons name="musical-note" size={20} color="#FFFFFF" />
                      </View>
                      <View>
                        <Text style={styles.modalPlaylistName}>{playlist.name}</Text>
                        <Text style={styles.modalPlaylistCount}>{playlist.songs?.length || 0} songs</Text>
                      </View>
                    </TouchableOpacity>
                  ))
                )}
              </ScrollView>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton, { width: '100%', marginTop: 20 }]}
                onPress={() => setAddToPlaylistModalVisible(false)}
              >
                <Text style={styles.buttonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  gradient: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  scrollContent: {
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 30,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerAddButton: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  section: {
    marginBottom: 35,
    paddingHorizontal: 25,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  playlistScroll: {
    marginHorizontal: -25,
    paddingHorizontal: 25,
  },
  createPlaylistCard: {
    width: 140,
    height: 180,
    marginRight: 20,
    borderRadius: 25,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderStyle: 'dashed',
  },
  createPlaylistGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  createPlaylistText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
  },
  playlistCard: {
    width: 140,
    marginRight: 20,
  },
  playlistImageContainer: {
    width: 140,
    height: 140,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  playlistName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  playlistCount: {
    fontSize: 13,
    color: '#B0B0B0',
    marginTop: 4,
  },
  songItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 20,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'space-between'
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  songImage: {
    width: 60,
    height: 60,
    borderRadius: 15,
  },
  songInfo: {
    flex: 1,
    marginLeft: 15,
  },
  songTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  songArtist: {
    fontSize: 14,
    color: '#B0B0B0',
  },
  songActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginRight: 12,
    padding: 4,
  },
  playButtonSmall: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  activePlayButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  modalView: {
    width: '85%',
    backgroundColor: '#1a1a2e',
    borderRadius: 30,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 25,
  },
  inputContainer: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 55,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginBottom: 25,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    height: 50,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  createButton: {
    backgroundColor: COLORS.primary,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  playlistListModal: {
    width: '100%',
  },
  modalPlaylistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  modalPlaylistIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  modalPlaylistName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalPlaylistCount: {
    color: '#B0B0B0',
    fontSize: 12,
    marginTop: 2,
  },
  emptyText: {
    color: '#B0B0B0',
    textAlign: 'center',
    marginTop: 20,
  }
});
