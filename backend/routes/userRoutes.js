const express = require('express');
const router = express.Router();
const { 
    getUserProfile, 
    updateProfile, 
    getWatchlist, 
    addToWatchlist, 
    removeFromWatchlist 
} = require('../controllers/userController');
const { auth } = require('../middleware/auth');

router.get('/:id', getUserProfile);
router.put('/:id', auth, updateProfile);

router.get('/:id/watchlist', auth, getWatchlist);
router.post('/:id/watchlist', auth, addToWatchlist);
router.delete('/:id/watchlist/:movieId', auth, removeFromWatchlist);

module.exports = router;
