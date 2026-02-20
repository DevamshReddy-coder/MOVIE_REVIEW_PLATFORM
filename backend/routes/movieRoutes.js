const express = require('express');
const router = express.Router();
const { getMovies, getMovieById, createMovie, updateMovie, deleteMovie } = require('../controllers/movieController');
const { addReview, getMovieReviews, deleteReview } = require('../controllers/reviewController');
const { auth, admin } = require('../middleware/auth');

router.get('/', getMovies);
router.get('/:id', getMovieById);
router.post('/', auth, admin, createMovie);
router.put('/:id', auth, admin, updateMovie);
router.delete('/:id', auth, admin, deleteMovie);

router.get('/:id/reviews', getMovieReviews);
router.post('/:id/reviews', auth, addReview);
router.delete('/:id/reviews/:reviewId', auth, deleteReview);

module.exports = router;
