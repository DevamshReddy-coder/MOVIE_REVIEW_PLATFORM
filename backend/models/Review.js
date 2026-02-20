const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    movie: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Movie',
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    reviewText: {
        type: String,
        required: true,
        trim: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

// Prevent multiple reviews from same user for same movie
reviewSchema.index({ user: 1, movie: 1 }, { unique: true });

// Static method to calculate average rating
reviewSchema.statics.calculateAverageRating = async function(movieId) {
    const stats = await this.aggregate([
        { $match: { movie: movieId } },
        {
            $group: {
                _id: '$movie',
                averageRating: { $avg: '$rating' },
                totalReviews: { $sum: 1 }
            }
        }
    ]);

    if (stats.length > 0) {
        await mongoose.model('Movie').findByIdAndUpdate(movieId, {
            averageRating: Math.round(stats[0].averageRating * 10) / 10,
            totalReviews: stats[0].totalReviews
        });
    } else {
        await mongoose.model('Movie').findByIdAndUpdate(movieId, {
            averageRating: 0,
            totalReviews: 0
        });
    }
};

// Call calculateAverageRating after save
reviewSchema.post('save', function() {
    this.constructor.calculateAverageRating(this.movie);
});

// Call calculateAverageRating before remove
reviewSchema.post('remove', function() {
    this.constructor.calculateAverageRating(this.movie);
});

module.exports = mongoose.model('Review', reviewSchema);
