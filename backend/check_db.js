require('dotenv').config();
const mongoose = require('mongoose');
const Song = require('./src/models/Song');

const checkData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const count = await Song.countDocuments();
        console.log(`Total Songs in Database: ${count}`);

        if (count > 0) {
            const songs = await Song.find().limit(5);
            console.log('Sample Songs:', songs.map(s => s.title));
        } else {
            console.log('No songs found. Please run the seed script.');
        }

        await mongoose.disconnect();
    } catch (error) {
        console.error('Error:', error);
    }
};

checkData();
