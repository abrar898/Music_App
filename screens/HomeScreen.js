import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  ActivityIndicator,
  RefreshControl,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase-config';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES } from '../constants/theme';
import { songService, genreService } from '../services/api';
import { usePlayer } from '../context/PlayerContext';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation();
  const { playSong, currentSong, isPlaying } = usePlayer();

  const [trendingSongs, setTrendingSongs] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [songsRes, genresRes] = await Promise.all([
        songService.getAllSongs(),
        genreService.getAllGenres()
      ]);

      setTrendingSongs(songsRes.data.data);
      setGenres(genresRes.data.data);
    } catch (error) {
      console.error('Error fetching home data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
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
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
          }
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>{getGreeting()}</Text>
              <Text style={styles.username}>{auth.currentUser?.email?.split('@')[0]}</Text>
            </View>
            <TouchableOpacity onPress={handleLogout} style={styles.profileButton}>
              <LinearGradient
                colors={[COLORS.primary, COLORS.secondary]}
                style={styles.profileAvatar}
              >
                <Text style={styles.profileInitial}>
                  {auth.currentUser?.email?.charAt(0).toUpperCase() || 'U'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Featured Section (Horizontal Large Cards) */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Featured Tracks</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredList}>
              {trendingSongs.slice(0, 3).map((song) => (
                <TouchableOpacity
                  key={song._id}
                  style={styles.featuredCard}
                  onPress={() => {
                    playSong(song, trendingSongs);
                    navigation.navigate('Player');
                  }}
                >
                  <Image source={{ uri: song.coverArtUrl }} style={styles.featuredImage} />
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.8)']}
                    style={styles.featuredOverlay}
                  >
                    <View style={styles.featuredInfo}>
                      <Text style={styles.featuredTitle} numberOfLines={1}>{song.title}</Text>
                      <Text style={styles.featuredArtist} numberOfLines={1}>{song.artist.name}</Text>
                    </View>
                    <View style={styles.featuredPlayButton}>
                      <Ionicons name="play" size={24} color="#FFFFFF" />
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Categories / Genres */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Browse Categories</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesList}>
              {genres.map((genre) => (
                <TouchableOpacity
                  key={genre._id}
                  style={styles.categoryCard}
                  onPress={() => navigation.navigate('Category', { genre })}
                >
                  <LinearGradient
                    colors={[genre.color || COLORS.primary, 'rgba(0,0,0,0.3)']}
                    style={styles.categoryGradient}
                  >
                    <Text style={styles.categoryName}>{genre.name}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Trending Tracks (Vertical List) */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Trending Now</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See All</Text>
              </TouchableOpacity>
            </View>
            {trendingSongs.map((song) => (
              <TouchableOpacity
                key={song._id}
                style={styles.trackItem}
                onPress={() => {
                  playSong(song, trendingSongs);
                  navigation.navigate('Player');
                }}
              >
                <Image source={{ uri: song.coverArtUrl }} style={styles.trackImage} />
                <View style={styles.trackInfo}>
                  <Text style={styles.trackTitle} numberOfLines={1}>
                    {song.title}
                  </Text>
                  <Text style={styles.trackArtist} numberOfLines={1}>
                    {song.artist.name}
                  </Text>
                </View>
                <View style={styles.trackRight}>
                  <Text style={styles.trackDuration}>
                    {formatDuration(song.duration)}
                  </Text>
                  <View style={[styles.playButtonSmall, currentSong?._id === song._id && styles.activePlayButton]}>
                    <Ionicons
                      name={currentSong?._id === song._id && isPlaying ? 'pause' : 'play'}
                      size={18}
                      color={COLORS.white}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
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
  greeting: {
    fontSize: 14,
    color: '#B0B0B0',
    letterSpacing: 1,
  },
  username: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 4,
  },
  profileButton: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  profileAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  profileInitial: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 35,
    paddingHorizontal: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  seeAll: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  featuredList: {
    marginHorizontal: -25,
    paddingHorizontal: 25,
  },
  featuredCard: {
    width: width * 0.75,
    height: 200,
    borderRadius: 25,
    marginRight: 20,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  featuredOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredInfo: {
    flex: 1,
  },
  featuredTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  featuredArtist: {
    color: '#E0E0E0',
    fontSize: 14,
    marginTop: 4,
  },
  featuredPlayButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  categoriesList: {
    marginHorizontal: -25,
    paddingHorizontal: 25,
  },
  categoryCard: {
    width: 120,
    height: 120,
    borderRadius: 20,
    marginRight: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  categoryGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
  },
  categoryName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  trackImage: {
    width: 60,
    height: 60,
    borderRadius: 15,
  },
  trackInfo: {
    flex: 1,
    marginLeft: 15,
  },
  trackTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  trackArtist: {
    fontSize: 14,
    color: '#B0B0B0',
  },
  trackRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trackDuration: {
    fontSize: 12,
    color: '#808080',
    marginRight: 15,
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
});

