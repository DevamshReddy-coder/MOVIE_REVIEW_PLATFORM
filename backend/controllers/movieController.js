const Movie = require('../models/Movie');
const Review = require('../models/Review');

exports.getMovies = async (req, res) => {
    try {
        const { genre, year, search, sort, page = 1, limit = 10 } = req.query;
        
        const query = {};
        if (genre) query.genre = genre;
        if (year) query.releaseYear = year;
        if (search) {
            query.title = { $regex: search, $options: 'i' };
        }

        const sortOptions = {};
        if (sort === 'rating') sortOptions.averageRating = -1;
        else if (sort === 'newest') sortOptions.releaseYear = -1;
        else sortOptions.createdAt = -1;

        const movies = await Movie.find(query)
            .sort(sortOptions)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .exec();

        const count = await Movie.countDocuments(query);

        res.json({
            movies,
            totalPages: Math.ceil(count / limit),
            currentPage: page
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' });
        }
        
        const reviews = await Review.find({ movie: req.params.id }).populate('user', 'username profilePicture');
        
        res.json({ movie, reviews });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createMovie = async (req, res) => {
    try {
        const movie = await Movie.create(req.body);
        res.status(201).json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!movie) return res.status(404).json({ message: 'Movie not found' });
        res.json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);
        if (!movie) return res.status(404).json({ message: 'Movie not found' });
        // Also delete associated reviews
        await Review.deleteMany({ movie: req.params.id });
        res.json({ message: 'Movie and associated reviews deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

