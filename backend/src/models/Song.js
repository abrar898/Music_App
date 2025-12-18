const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Artist',
        required: true
    },
    album: {
        type: String,
        trim: true
    },
    duration: {
        type: Number, // Duration in seconds
        required: true
    },
    genre: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Genre'
    },
    releaseYear: {
        type: Number
    },
    coverArtUrl: {
        type: String
    },
    audioUrl: {
        type: String,
        required: true
    },
    // External API references
    jiosaavnId: {
        type: String,
        unique: true,
        sparse: true
    },
    deezerId: {
        type: String,
        unique: true,
        sparse: true
    },
    // Metadata
    playCount: {
        type: Number,
        default: 0
    },
    likes: {
        type: Number,
        default: 0
    },
    language: {
        type: String,
        default: 'English'
    },
    explicit: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Indexes for better query performance
songSchema.index({ title: 'text', album: 'text' });
songSchema.index({ artist: 1 });
songSchema.index({ genre: 1 });
songSchema.index({ playCount: -1 });

const Song = mongoose.model('Song', songSchema);

module.exports = Song;
