require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/database');
const Genre = require('./models/Genre');
const Artist = require('./models/Artist');
const Song = require('./models/Song');

/**
 * Database Seed Script
 * Populates the database with initial genres and sample data
 */

const genres = [
    { name: 'Pop', description: 'Popular music with catchy melodies', color: '#FF6B9D', popularity: 95 },
    { name: 'Rock', description: 'Strong beat and electric guitars', color: '#FF4444', popularity: 85 },
    { name: 'Hip Hop', description: 'Rhythmic music with rap vocals', color: '#9B59B6', popularity: 90 },
    { name: 'Electronic', description: 'Produced using electronic instruments', color: '#3498DB', popularity: 80 },
    { name: 'Jazz', description: 'Sophisticated music with improvisation', color: '#E67E22', popularity: 70 },
    { name: 'Classical', description: 'Traditional orchestral music', color: '#95A5A6', popularity: 65 },
    { name: 'R&B', description: 'Rhythm and blues with soulful vocals', color: '#E91E63', popularity: 85 },
    { name: 'Country', description: 'American roots music', color: '#8D6E63', popularity: 75 },
    { name: 'Bollywood', description: 'Indian film music', color: '#FF9800', popularity: 88 },
    { name: 'Reggae', description: 'Jamaican music', color: '#4CAF50', popularity: 70 },
    { name: 'Latin', description: 'Music from Latin American regions', color: '#FFEB3B', popularity: 82 },
    { name: 'Metal', description: 'Heavy, aggressive rock music', color: '#212121', popularity: 75 },
    { name: 'Indie', description: 'Independent music', color: '#00BCD4', popularity: 78 },
    { name: 'Blues', description: 'Emotional music', color: '#1976D2', popularity: 68 },
    { name: 'Folk', description: 'Traditional acoustic music', color: '#689F38', popularity: 65 }
];

const sampleSongs = [
    {
        title: "Summer Breeze",
        artist: "Chill Vibes",
        album: "Summer Hits",
        genre: "Pop",
        duration: 372,
        coverArtUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        releaseYear: 2023,
        language: "English"
    },
    {
        title: "Electric Dreams",
        artist: "Synthwave King",
        album: "Neon Nights",
        genre: "Electronic",
        duration: 425,
        coverArtUrl: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?w=500&q=80",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        releaseYear: 2024,
        language: "English"
    },
    {
        title: "Midnight Jazz",
        artist: "Smooth Quartet",
        album: "Late Night",
        genre: "Jazz",
        duration: 340,
        coverArtUrl: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=500&q=80",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        releaseYear: 2022,
        language: "Instrumental"
    },
    {
        title: "Rock Anthem",
        artist: "The Thunder",
        album: "High Voltage",
        genre: "Rock",
        duration: 310,
        coverArtUrl: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=500&q=80",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        releaseYear: 2023,
        language: "English"
    },
    {
        title: "Classical Symphony",
        artist: "Royal Orchestra",
        album: "Masterpieces",
        genre: "Classical",
        duration: 350,
        coverArtUrl: "https://images.unsplash.com/photo-1507838153414-b4b713384ebd?w=500&q=80",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        releaseYear: 2020,
        language: "Instrumental"
    },
    {
        title: "Urban Beat",
        artist: "MC Flow",
        album: "Street Life",
        genre: "Hip Hop",
        duration: 360,
        coverArtUrl: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=500&q=80",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        releaseYear: 2024,
        language: "English"
    },
    {
        title: "Acoustic Morning",
        artist: "Jane Doe",
        album: "Unplugged",
        genre: "Folk",
        duration: 290,
        coverArtUrl: "https://images.unsplash.com/photo-1485579149621-3123dd979885?w=500&q=80",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
        releaseYear: 2023,
        language: "English"
    },
    {
        title: "Bollywood Dance",
        artist: "Desi Beats",
        album: "Mumbai Nights",
        genre: "Bollywood",
        duration: 320,
        coverArtUrl: "https://images.unsplash.com/photo-1583244532610-2a234e7c3eca?w=500&q=80",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        releaseYear: 2024,
        language: "Hindi"
    }
];

const seedDatabase = async () => {
    try {
        console.log('🌱 Starting database seed...\n');
        await connectDB();

        // 1. Clear existing data
        console.log('🗑️  Clearing existing data...');
        await Promise.all([
            Genre.deleteMany({}),
            Artist.deleteMany({}),
            Song.deleteMany({})
        ]);

        // 2. Insert genres
        console.log('🎼 Inserting genres...');
        const insertedGenres = await Genre.insertMany(genres);
        console.log(`✅ ${insertedGenres.length} genres created.\n`);

        // 3. Insert Sample Songs
        console.log('🎵 Inserting sample songs...');
        let totalSongs = 0;

        for (const songData of sampleSongs) {
            // Find or create Artist
            let artist = await Artist.findOne({ name: songData.artist });
            if (!artist) {
                artist = await Artist.create({
                    name: songData.artist,
                    bio: 'Artist bio unavailable',
                    image: songData.coverArtUrl
                });
            }

            // Find Genre
            const genre = insertedGenres.find(g => g.name === songData.genre) || insertedGenres[0];

            // Create Song
            await Song.create({
                title: songData.title,
                artist: artist._id,
                album: songData.album,
                duration: songData.duration,
                genre: genre._id,
                releaseYear: songData.releaseYear,
                coverArtUrl: songData.coverArtUrl,
                audioUrl: songData.audioUrl,
                language: songData.language
            });
            totalSongs++;
        }

        console.log(`\n✅ Database seeded successfully with ${totalSongs} songs!`);
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
