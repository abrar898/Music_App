require('dotenv').config();
const mongoose = require('mongoose');
const Song = require('./models/Song');
const Artist = require('./models/Artist');
const Genre = require('./models/Genre');

const localSongs = [
    {
        title: 'After Dark x Sweater Weather',
        artist: 'Mr. Kitty',
        genre: 'Electronic',
        audioUrl: 'http://192.168.18.46:5000/public/music/after_dark.mp3',
        coverArtUrl: 'https://i1.sndcdn.com/artworks-000661272016-9x0h0y-t500x500.jpg',
        duration: 240
    },
    {
        title: 'August Diaries',
        artist: 'DHARIA',
        genre: 'Pop',
        audioUrl: 'http://192.168.18.46:5000/public/music/august_diaries.mp3',
        coverArtUrl: 'https://i.ytimg.com/vi/4w8r7q7q7qY/maxresdefault.jpg',
        duration: 200
    },
    {
        title: 'Enemy (Solo Leveling)',
        artist: 'Imagine Dragons',
        genre: 'Rock',
        audioUrl: 'http://192.168.18.46:5000/public/music/enemy.mp3',
        coverArtUrl: 'https://i.ytimg.com/vi/F5tSoaJ93ac/maxresdefault.jpg',
        duration: 180
    },
    {
        title: 'Slavic Blood Funk',
        artist: 'HXDES',
        genre: 'Phonk',
        audioUrl: 'http://192.168.18.46:5000/public/music/slavic_blood.mp3',
        coverArtUrl: 'https://i.ytimg.com/vi/1q2w3e4r5t6/maxresdefault.jpg',
        duration: 150
    },
    {
        title: 'Ishq Mubarak',
        artist: 'Arijit Singh',
        genre: 'Bollywood',
        audioUrl: 'http://192.168.18.46:5000/public/music/ishq_mubarak.mp3',
        coverArtUrl: 'https://i.ytimg.com/vi/1q2w3e4r5t6/maxresdefault.jpg',
        duration: 300
    },
    {
        title: 'Barbaad',
        artist: 'Jubin Nautiyal',
        genre: 'Bollywood',
        audioUrl: 'http://192.168.18.46:5000/public/music/barbaad.mp3',
        coverArtUrl: 'https://i.ytimg.com/vi/1q2w3e4r5t6/maxresdefault.jpg',
        duration: 280
    }
];

const seedLocal = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing songs to avoid duplicates (optional, but good for clean slate)
        // await Song.deleteMany({});
        // console.log('Cleared existing songs');

        for (const songData of localSongs) {
            // Find or create artist
            let artist = await Artist.findOne({ name: songData.artist });
            if (!artist) {
                artist = await Artist.create({
                    name: songData.artist,
                    imageUrl: songData.coverArtUrl
                });
            }

            // Find or create genre
            let genre = await Genre.findOne({ name: songData.genre });
            if (!genre) {
                genre = await Genre.create({
                    name: songData.genre,
                    color: '#' + (Math.random() * 0xFFFFFF << 0).toString(16)
                });
            }

            // Create song
            await Song.create({
                title: songData.title,
                artist: artist._id,
                genre: genre._id,
                audioUrl: songData.audioUrl,
                coverArtUrl: songData.coverArtUrl,
                duration: songData.duration,
                plays: 0,
                likes: 0
            });
            console.log(`Added song: ${songData.title}`);
        }

        console.log('Local songs seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding local songs:', error);
        process.exit(1);
    }
};

seedLocal();
