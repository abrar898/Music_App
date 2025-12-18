import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    ActivityIndicator,
    StatusBar,
    Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, FONTS, SIZES } from '../constants/theme';
import { songService } from '../services/api';
import { usePlayer } from '../context/PlayerContext';

const { width } = Dimensions.get('window');

export default function CategoryScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { genre } = route.params;
    const { playSong, currentSong, isPlaying } = usePlayer();
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSongs();
    }, []);

    const loadSongs = async () => {
        try {
            const response = await songService.getAllSongs();
            const allSongs = response.data.data;
            const filteredSongs = allSongs.filter(s => s.genre && s.genre._id === genre._id);
            setSongs(filteredSongs);
        } catch (error) {
            console.error('Error loading category songs:', error);
        } finally {
            setLoading(false);
        }
    };

    const renderSongItem = ({ item }) => (
        <TouchableOpacity
            style={styles.songItem}
            onPress={() => {
                playSong(item, songs);
                navigation.navigate('Player');
            }}
        >
            <Image source={{ uri: item.coverArtUrl }} style={styles.songImage} />
            <View style={styles.songInfo}>
                <Text style={styles.songTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.songArtist} numberOfLines={1}>{item.artist.name}</Text>
            </View>
            <View style={[styles.playButtonSmall, currentSong?._id === item._id && styles.activePlayButton]}>
                <Ionicons
                    name={currentSong?._id === item._id && isPlaying ? 'pause' : 'play'}
                    size={18}
                    color={COLORS.white}
                />
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={['#1a1a2e', '#16213e', '#0f3460']}
                style={styles.gradient}
            >
                <View style={styles.header}>
                    <LinearGradient
                        colors={[genre.color || COLORS.primary, 'transparent']}
                        style={styles.headerGradient}
                    >
                        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                            <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
                        </TouchableOpacity>

                        <View style={styles.headerContent}>
                            <View style={styles.genreIconContainer}>
                                <Ionicons name="musical-notes" size={40} color="#FFFFFF" />
                            </View>
                            <Text style={styles.headerTitle}>{genre.name}</Text>
                            <Text style={styles.songCount}>{songs.length} Tracks</Text>

                            <TouchableOpacity
                                style={styles.playAllButton}
                                onPress={() => songs.length > 0 && playSong(songs[0], songs)}
                            >
                                <LinearGradient
                                    colors={[COLORS.primary, COLORS.secondary]}
                                    style={styles.playAllGradient}
                                >
                                    <Ionicons name="play" size={20} color="#FFFFFF" />
                                    <Text style={styles.playAllText}>Play All</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </LinearGradient>
                </View>

                {loading ? (
                    <View style={styles.center}>
                        <ActivityIndicator size="large" color={COLORS.primary} />
                    </View>
                ) : (
                    <FlatList
                        data={songs}
                        renderItem={renderSongItem}
                        keyExtractor={item => item._id}
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={
                            <View style={styles.center}>
                                <Ionicons name="musical-note-outline" size={60} color="rgba(255,255,255,0.1)" />
                                <Text style={styles.emptyText}>No songs found in this category.</Text>
                            </View>
                        }
                    />
                )}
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
    header: {
        height: 320,
    },
    headerGradient: {
        flex: 1,
        paddingTop: 50,
        paddingHorizontal: 25,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerContent: {
        alignItems: 'center',
        marginTop: 10,
    },
    genreIconContainer: {
        width: 80,
        height: 80,
        borderRadius: 25,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    headerTitle: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
    },
    songCount: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.7)',
        marginTop: 5,
        letterSpacing: 1,
    },
    playAllButton: {
        marginTop: 25,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    playAllGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 25,
    },
    playAllText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    listContent: {
        paddingHorizontal: 25,
        paddingTop: 20,
        paddingBottom: 100,
    },
    songItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 20,
        padding: 12,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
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
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    songArtist: {
        color: '#B0B0B0',
        fontSize: 14,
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
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
    },
    emptyText: {
        color: '#B0B0B0',
        fontSize: 16,
        marginTop: 15,
    },
});
