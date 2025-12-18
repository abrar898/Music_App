const mongoose = require('mongoose');

const artistSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    bio: {
        type: String,
        trim: true
    },
    imageUrl: {
        type: String
    },
    genres: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Genre'
    }],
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
    // Social media links
    socialLinks: {
        spotify: String,
        instagram: String,
        twitter: String,
        website: String
    },
    // Stats
    followers: {
        type: Number,
        default: 0
    },
    verified: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Virtual for getting all songs by this artist
artistSchema.virtual('songs', {
    ref: 'Song',
    localField: '_id',
    foreignField: 'artist'
});

// Ensure virtuals are included when converting to JSON
artistSchema.set('toJSON', { virtuals: true });
artistSchema.set('toObject', { virtuals: true });

// Index for text search
artistSchema.index({ name: 'text', bio: 'text' });

const Artist = mongoose.model('Artist', artistSchema);

module.exports = Artist;
