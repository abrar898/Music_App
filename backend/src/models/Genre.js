const mongoose = require('mongoose');

const genreSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    imageUrl: {
        type: String
    },
    color: {
        type: String,
        default: '#1DB954' // Spotify green as default
    },
    // Popularity metrics
    popularity: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    }
}, {
    timestamps: true
});

// Virtual for getting all songs in this genre
genreSchema.virtual('songs', {
    ref: 'Song',
    localField: '_id',
    foreignField: 'genre'
});

// Ensure virtuals are included
genreSchema.set('toJSON', { virtuals: true });
genreSchema.set('toObject', { virtuals: true });

const Genre = mongoose.model('Genre', genreSchema);

module.exports = Genre;
