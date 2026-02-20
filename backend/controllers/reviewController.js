const Review = require('../models/Review');
const Movie = require('../models/Movie');

exports.addReview = async (req, res) => {
    try {
        const { rating, reviewText } = req.body;
        const movieId = req.params.id;
        const userId = req.user._id;

        // Check if movie exists
        const movie = await Movie.findById(movieId);
        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' });
        }

        // Check if user already reviewed this movie
        const existingReview = await Review.findOne({ user: userId, movie: movieId });
        if (existingReview) {
            return res.status(400).json({ message: 'You have already reviewed this movie' });
        }

        const review = await Review.create({
            user: userId,
            movie: movieId,
            rating,
            reviewText
        });

        res.status(201).json(review);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMovieReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ movie: req.params.id })
            .populate('user', 'username profilePicture')
            .sort({ createdAt: -1 });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteReview = async (req, res) => {
    try {
        const review = await Review.findById(req.params.reviewId);
        if (!review) return res.status(404).json({ message: 'Review not found' });

        // Only review owner or admin can delete
        if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await review.remove();
        res.json({ message: 'Review removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

