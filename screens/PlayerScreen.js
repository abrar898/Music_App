import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Image,
  ActivityIndicator,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES } from '../constants/theme';
import { usePlayer } from '../context/PlayerContext';

const { width, height } = Dimensions.get('window');

export default function PlayerScreen() {
  const navigation = useNavigation();
  const {
    currentSong,
    isPlaying,
    pauseSong,
    resumeSong,
    nextSong,
    prevSong,
    position,
    duration,
    seekTo
  } = usePlayer();

  const [isLiked, setIsLiked] = useState(false);

  // If no song is selected, go back
  useEffect(() => {
    if (!currentSong) {
      navigation.goBack();
    }
  }, [currentSong]);

  if (!currentSong) return null;

  const formatTime = (millis) => {
    if (!millis) return '0:00';
    const totalSeconds = Math.floor(millis / 1000);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? (position / duration) * 100 : 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Dynamic Background */}
      <View style={styles.backgroundContainer}>
        <Image
          source={{ uri: currentSong.coverArtUrl }}
          style={styles.backgroundImage}
          blurRadius={50}
        />
        <LinearGradient
          colors={['rgba(26,26,46,0.5)', '#1a1a2e']}
          style={styles.backgroundOverlay}
        />
      </View>

      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.headerButton}
          >
            <Ionicons name="chevron-down" size={30} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerSubtitle}>PLAYING FROM</Text>
            <Text style={styles.headerTitle} numberOfLines={1}>Trending Tracks</Text>
          </View>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="ellipsis-vertical" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Album Art */}
          <View style={styles.albumArtWrapper}>
            <View style={styles.albumArtShadow}>
              <Image
                source={{ uri: currentSong.coverArtUrl }}
                style={styles.albumArt}
              />
            </View>
          </View>

          {/* Song Info */}
          <View style={styles.songInfoContainer}>
            <View style={styles.titleWrapper}>
              <Text style={styles.songTitle} numberOfLines={1}>{currentSong.title}</Text>
              <Text style={styles.songArtist}>{currentSong.artist.name || currentSong.artist}</Text>
            </View>
            <TouchableOpacity
              onPress={() => setIsLiked(!isLiked)}
              style={styles.likeButton}
            >
              <Ionicons
                name={isLiked ? 'heart' : 'heart-outline'}
                size={32}
                color={isLiked ? COLORS.primary : '#FFFFFF'}
              />
            </TouchableOpacity>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressSection}>
            <View style={styles.progressBarContainer}>
              <View style={styles.progressBarBackground}>
                <LinearGradient
                  colors={[COLORS.primary, COLORS.secondary]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.progressBarFill, { width: `${progressPercent}%` }]}
                />
              </View>
              <View style={[styles.progressKnob, { left: `${progressPercent}%` }]} />
            </View>
            <View style={styles.timeContainer}>
              <Text style={styles.timeText}>{formatTime(position)}</Text>
              <Text style={styles.timeText}>{formatTime(duration)}</Text>
            </View>
          </View>

          {/* Controls */}
          <View style={styles.controlsContainer}>
            <TouchableOpacity style={styles.secondaryControl}>
              <Ionicons name="shuffle" size={24} color="#B0B0B0" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.mainControl} onPress={prevSong}>
              <Ionicons name="play-skip-back" size={36} color="#FFFFFF" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.playPauseContainer}
              onPress={isPlaying ? pauseSong : resumeSong}
            >
              <LinearGradient
                colors={[COLORS.primary, COLORS.secondary]}
                style={styles.playPauseButton}
              >
                <Ionicons
                  name={isPlaying ? 'pause' : 'play'}
                  size={42}
                  color="#FFFFFF"
                  style={!isPlaying ? { marginLeft: 5 } : {}}
                />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.mainControl} onPress={nextSong}>
              <Ionicons name="play-skip-forward" size={36} color="#FFFFFF" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryControl}>
              <Ionicons name="repeat" size={24} color="#B0B0B0" />
            </TouchableOpacity>
          </View>

          {/* Additional Actions */}
          <View style={styles.bottomActions}>
            <TouchableOpacity style={styles.bottomActionButton}>
              <Ionicons name="share-outline" size={22} color="#FFFFFF" />
              <Text style={styles.bottomActionText}>Share</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.bottomActionButton}>
              <Ionicons name="list-outline" size={22} color="#FFFFFF" />
              <Text style={styles.bottomActionText}>Queue</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.bottomActionButton}>
              <Ionicons name="bluetooth-outline" size={22} color="#FFFFFF" />
              <Text style={styles.bottomActionText}>Devices</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  backgroundContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    opacity: 0.5,
  },
  backgroundOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTextContainer: {
    alignItems: 'center',
    flex: 1,
  },
  headerSubtitle: {
    color: '#B0B0B0',
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 2,
  },
  scrollContent: {
    alignItems: 'center',
    paddingBottom: 60,
  },
  albumArtWrapper: {
    marginTop: 20,
    marginBottom: 40,
    width: width * 0.85,
    height: width * 0.85,
  },
  albumArtShadow: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 20,
  },
  albumArt: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
  },
  songInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: width * 0.85,
    marginBottom: 35,
  },
  titleWrapper: {
    flex: 1,
  },
  songTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  songArtist: {
    fontSize: 18,
    color: '#B0B0B0',
    fontWeight: '500',
  },
  likeButton: {
    padding: 10,
  },
  progressSection: {
    width: width * 0.85,
    marginBottom: 40,
  },
  progressBarContainer: {
    height: 20,
    justifyContent: 'center',
  },
  progressBarBackground: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressKnob: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    marginLeft: -8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  timeText: {
    color: '#B0B0B0',
    fontSize: 12,
    fontWeight: '500',
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: width * 0.85,
    marginBottom: 50,
  },
  secondaryControl: {
    padding: 10,
  },
  mainControl: {
    padding: 10,
  },
  playPauseContainer: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
  playPauseButton: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: width,
    paddingHorizontal: 20,
  },
  bottomActionButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  bottomActionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

