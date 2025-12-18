import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Dimensions,
  Image,
  ActivityIndicator,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES } from '../constants/theme';
import { songService, genreService } from '../services/api';
import { usePlayer } from '../context/PlayerContext';

const { width } = Dimensions.get('window');

export default function SearchScreen() {
  const navigation = useNavigation();
  const { playSong, currentSong, isPlaying } = usePlayer();

  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery) {
        performSearch();
      } else {
        setSearchResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const fetchInitialData = async () => {
    try {
      const [genresRes, songsRes] = await Promise.all([
        genreService.getAllGenres(),
        songService.getAllSongs()
      ]);
      setCategories(genresRes.data.data);
      setTrending(songsRes.data.data);
    } catch (error) {
      console.error('Error fetching search data:', error);
    } finally {
      setInitialLoading(false);
    }
  };

  const performSearch = async () => {
    setLoading(true);
    try {
      const res = await songService.search(searchQuery);
      setSearchResults(res.data.data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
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
            <Text style={styles.title}>Explore</Text>
            <Text style={styles.subtitle}>Find your favorite music</Text>
          </View>

          {/* Search Bar */}
          <View style={styles.searchWrapper}>
            <LinearGradient
              colors={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']}
              style={styles.searchContainer}
            >
              <Ionicons name="search" size={22} color="#B0B0B0" style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Songs, artists, or albums"
                placeholderTextColor="#808080"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <Ionicons name="close-circle" size={22} color="#B0B0B0" />
                </TouchableOpacity>
              )}
            </LinearGradient>
          </View>

          {/* Categories */}
          {searchQuery.length === 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Browse Categories</Text>
              <View style={styles.categoriesGrid}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category._id}
                    style={styles.categoryCard}
                    onPress={() => navigation.navigate('Category', { genre: category })}
                  >
                    <LinearGradient
                      colors={[category.color || COLORS.primary, 'rgba(0,0,0,0.5)']}
                      style={styles.categoryGradient}
                    >
                      <Text style={styles.categoryName}>{category.name}</Text>
                      <Ionicons
                        name="musical-note"
                        size={40}
                        color="rgba(255,255,255,0.2)"
                        style={styles.categoryIcon}
                      />
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Trending */}
          {searchQuery.length === 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Trending Now</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalScroll}
              >
                {trending.slice(0, 6).map((item) => (
                  <TouchableOpacity
                    key={item._id}
                    style={styles.trendingCard}
                    onPress={() => {
                      playSong(item, trending);
                      navigation.navigate('Player');
                    }}
                  >
                    <Image source={{ uri: item.coverArtUrl }} style={styles.trendingImage} />
                    <View style={styles.trendingInfo}>
                      <Text style={styles.trendingTitle} numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text style={styles.trendingArtist} numberOfLines={1}>
                        {item.artist.name}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}

          {/* Search Results */}
          {searchQuery.length > 0 && (
            <View style={styles.section}>
              <View style={styles.resultsHeader}>
                <Text style={styles.sectionTitle}>Search Results</Text>
                {loading && <ActivityIndicator size="small" color={COLORS.primary} />}
              </View>

              {searchResults.length > 0 ? (
                searchResults.map((song) => (
                  <TouchableOpacity
                    key={song._id}
                    style={styles.searchResultItem}
                    onPress={() => {
                      playSong(song, searchResults);
                      navigation.navigate('Player');
                    }}
                  >
                    <Image source={{ uri: song.coverArtUrl }} style={styles.searchResultImage} />
                    <View style={styles.searchResultInfo}>
                      <Text style={styles.searchResultTitle} numberOfLines={1}>
                        {song.title}
                      </Text>
                      <Text style={styles.searchResultArtist} numberOfLines={1}>
                        {song.artist.name}
                      </Text>
                    </View>
                    <View style={[styles.playButtonSmall, currentSong?._id === song._id && styles.activePlayButton]}>
                      <Ionicons
                        name={currentSong?._id === song._id && isPlaying ? 'pause' : 'play'}
                        size={18}
                        color={COLORS.white}
                      />
                    </View>
                  </TouchableOpacity>
                ))
              ) : !loading && (
                <View style={styles.noResults}>
                  <View style={styles.noResultsIconContainer}>
                    <Ionicons name="search-outline" size={60} color="rgba(255,255,255,0.1)" />
                  </View>
                  <Text style={styles.noResultsText}>No results found</Text>
                  <Text style={styles.noResultsSubtext}>
                    We couldn't find any songs matching your search.
                  </Text>
                </View>
              )}
            </View>
          )}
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
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 16,
    color: '#B0B0B0',
    marginTop: 5,
  },
  searchWrapper: {
    paddingHorizontal: 25,
    marginBottom: 30,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 60,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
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
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: (width - 65) / 2,
    height: 110,
    marginBottom: 15,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  categoryGradient: {
    flex: 1,
    padding: 15,
    justifyContent: 'flex-end',
  },
  categoryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    zIndex: 1,
  },
  categoryIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  horizontalScroll: {
    paddingRight: 25,
  },
  trendingCard: {
    width: 160,
    marginRight: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 25,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  trendingImage: {
    width: '100%',
    height: 136,
    borderRadius: 20,
    marginBottom: 12,
  },
  trendingInfo: {
    paddingHorizontal: 4,
  },
  trendingTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  trendingArtist: {
    fontSize: 13,
    color: '#B0B0B0',
    marginTop: 4,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 20,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  searchResultImage: {
    width: 60,
    height: 60,
    borderRadius: 15,
  },
  searchResultInfo: {
    flex: 1,
    marginLeft: 15,
  },
  searchResultTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  searchResultArtist: {
    fontSize: 14,
    color: '#B0B0B0',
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
  noResults: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  noResultsIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.03)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  noResultsText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#B0B0B0',
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 20,
  },
});

