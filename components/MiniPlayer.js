import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { usePlayer } from '../context/PlayerContext';
import { COLORS } from '../constants/theme';

const { width } = Dimensions.get('window');

export default function MiniPlayer() {
    const navigation = useNavigation();
    const { currentSong, isPlaying, pauseSong, resumeSong, nextSong } = usePlayer();

    if (!currentSong) return null;

    return (
        <TouchableOpacity
            style={styles.container}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('Player')}
        >
            <LinearGradient
                colors={['rgba(30, 30, 50, 0.95)', 'rgba(20, 20, 40, 0.98)']}
                style={styles.gradient}
            >
                <Image source={{ uri: currentSong.coverArtUrl }} style={styles.coverArt} />

                <View style={styles.infoContainer}>
                    <Text style={styles.title} numberOfLines={1}>{currentSong.title}</Text>
                    <Text style={styles.artist} numberOfLines={1}>{currentSong.artist.name || currentSong.artist}</Text>
                </View>

                <View style={styles.controls}>
                    <TouchableOpacity onPress={isPlaying ? pauseSong : resumeSong} style={styles.controlButton}>
                        <Ionicons
                            name={isPlaying ? 'pause' : 'play'}
                            size={28}
                            color="#FFFFFF"
                        />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={nextSong} style={styles.controlButton}>
                        <Ionicons name="play-skip-forward" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 60, // Above the tab bar
        left: 10,
        right: 10,
        height: 70,
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        zIndex: 1000,
    },
    gradient: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    coverArt: {
        width: 50,
        height: 50,
        borderRadius: 12,
    },
    infoContainer: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
    },
    title: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: 'bold',
    },
    artist: {
        color: '#B0B0B0',
        fontSize: 12,
        marginTop: 2,
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    controlButton: {
        padding: 8,
        marginLeft: 5,
    },
});
