const Game = require('../models/gameModel');

// GET /games -> όλα τα games
exports.getAllGames = async (req, res) => {
  try {
    const games = await Game.find();
    res.status(200).json({ status: 'success', results: games.length, data: games });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

// GET /games/top -> top 5 games βάσει rating
exports.getTopGames = async (req, res) => {
  try {
    const games = await Game.find().sort({ rating: -1 }).limit(5);
    res.status(200).json({ status: 'success', results: games.length, data: games });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

// GET /games/genre -> JSON με κατηγορίες και παιχνίδια
exports.getGamesByGenre = async (req, res) => {
  try {
    const games = await Game.find({}, { name: 1, genre: 1, rating: 1, _id: 0 });

    const grouped = {};
    games.forEach(game => {
      if (!grouped[game.genre]) grouped[game.genre] = [];
      grouped[game.genre].push({
        name: game.name,
        rating: game.rating
      });
    });

    res.status(200).json({ status: 'success', results: Object.keys(grouped).length, data: grouped });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

// POST /games (protected) -> δημιουργία νέου game
exports.createGame = async (req, res) => {
  try {
    const game = await Game.create(req.body);
    res.status(201).json({ status: 'success', data: game });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

// PATCH /games/:id (protected) -> ενημέρωση game
exports.updateGame = async (req, res) => {
  try {
    const game = await Game.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.status(200).json({ status: 'success', data: game });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

// DELETE /games/:id (protected) -> διαγραφή game
exports.deleteGame = async (req, res) => {
  try {
    await Game.findByIdAndDelete(req.params.id);
    res.status(204).json({ status: 'success', data: null });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};
