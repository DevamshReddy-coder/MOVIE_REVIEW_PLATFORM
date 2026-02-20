const User = require('../models/User');
const Movie = require('../models/Movie');
const Review = require('../models/Review');

exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select('-password')
            .populate('watchlist');
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const reviews = await Review.find({ user: user._id }).populate('movie', 'title posterUrl');

        res.json({ user, reviews });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            user.username = req.body.username || user.username;
            user.email = req.body.email || user.email;
            if (req.body.password) {
                user.password = req.body.password;
            }
            if (req.body.profilePicture) {
                user.profilePicture = req.body.profilePicture;
            }

            const updatedUser = await user.save();
            res.json({
                id: updatedUser._id,
                username: updatedUser.username,
                email: updatedUser.email,
                profilePicture: updatedUser.profilePicture
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getWatchlist = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('watchlist');
        res.json(user.watchlist);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addToWatchlist = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const movieId = req.body.movieId;

        if (user.watchlist.includes(movieId)) {
            return res.status(400).json({ message: 'Already in watchlist' });
        }

        user.watchlist.push(movieId);
        await user.save();
        res.json({ message: 'Added to watchlist' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.removeFromWatchlist = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const movieId = req.params.movieId;

        user.watchlist = user.watchlist.filter(id => id.toString() !== movieId);
        await user.save();
        res.json({ message: 'Removed from watchlist' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
