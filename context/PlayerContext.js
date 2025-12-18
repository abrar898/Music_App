import React, { createContext, useState, useContext, useEffect } from 'react';
import { Audio } from 'expo-av';

const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
    const [sound, setSound] = useState(null);
    const [currentSong, setCurrentSong] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [queue, setQueue] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [position, setPosition] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        return () => {
            if (sound) {
                sound.unloadAsync();
            }
        };
    }, [sound]);

    const playSong = async (song, newQueue = null) => {
        try {
            if (sound) {
                await sound.unloadAsync();
            }

            if (newQueue) {
                setQueue(newQueue);
                const index = newQueue.findIndex(s => s._id === song._id);
                setCurrentIndex(index);
            } else if (currentIndex === -1 || queue[currentIndex]?._id !== song._id) {
                // If playing a song not in current queue context, make a new queue with just this song
                // Or append? For now, let's just set it as a single song queue if no queue provided
                setQueue([song]);
                setCurrentIndex(0);
            }

            const { sound: newSound } = await Audio.Sound.createAsync(
                { uri: song.audioUrl },
                { shouldPlay: true },
                onPlaybackStatusUpdate
            );

            setSound(newSound);
            setCurrentSong(song);
            setIsPlaying(true);
        } catch (error) {
            console.error('Error playing song:', error);
        }
    };

    const onPlaybackStatusUpdate = (status) => {
        if (status.isLoaded) {
            setPosition(status.positionMillis);
            setDuration(status.durationMillis);
            setIsPlaying(status.isPlaying);

            if (status.didJustFinish) {
                nextSong();
            }
        }
    };

    const pauseSong = async () => {
        if (sound) {
            await sound.pauseAsync();
            setIsPlaying(false);
        }
    };

    const resumeSong = async () => {
        if (sound) {
            await sound.playAsync();
            setIsPlaying(true);
        }
    };

    const nextSong = async () => {
        if (queue.length > 0 && currentIndex < queue.length - 1) {
            const nextIndex = currentIndex + 1;
            setCurrentIndex(nextIndex);
            await playSong(queue[nextIndex]);
        }
    };

    const prevSong = async () => {
        if (queue.length > 0 && currentIndex > 0) {
            const prevIndex = currentIndex - 1;
            setCurrentIndex(prevIndex);
            await playSong(queue[prevIndex]);
        } else {
            // Restart current song
            if (sound) {
                await sound.replayAsync();
            }
        }
    };

    const seekTo = async (millis) => {
        if (sound) {
            await sound.setPositionAsync(millis);
        }
    }

    return (
        <PlayerContext.Provider
            value={{
                currentSong,
                isPlaying,
                queue,
                position,
                duration,
                playSong,
                pauseSong,
                resumeSong,
                nextSong,
                prevSong,
                seekTo
            }}
        >
            {children}
        </PlayerContext.Provider>
    );
};

export const usePlayer = () => useContext(PlayerContext);
