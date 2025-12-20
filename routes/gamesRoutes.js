const express = require('express');
const router = express.Router();
const gamesController = require('../controllers/gamesController');
const { protect } = require('../middleware/authMiddleware');

// GET /games
router.get('/', gamesController.getAllGames);

// GET /games/top
router.get('/top', gamesController.getTopGames);

// GET /games/genre
router.get('/genre', gamesController.getGamesByGenre);

// Protected routes
router.post('/', protect, gamesController.createGame);
router.patch('/:id', protect, gamesController.updateGame);
router.delete('/:id', protect, gamesController.deleteGame);

module.exports = router;
