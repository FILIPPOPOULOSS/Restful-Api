const mongoose = require('mongoose');
const Game = require('../models/gameModel');
const connectDB = require('../config/db');

const gamesData = [
  { name: 'God of War', genre: 'Action', rating: 9.5 },
  { name: 'The Witcher 3', genre: 'RPG', rating: 9.8 },
  { name: 'FIFA 24', genre: 'Sports', rating: 8.7 },
  { name: 'Horizon Forbidden West', genre: 'Action', rating: 9.0 },
  { name: 'Cyberpunk 2077', genre: 'RPG', rating: 8.5 },
  { name: 'NBA 2K24', genre: 'Sports', rating: 8.3 }
];


const populateGames = async () => {
  try {
    await connectDB();
    await Game.deleteMany();   // Καθαρίζει τα προηγούμενα
    await Game.insertMany(gamesData);
    console.log('Games collection populated');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

populateGames();
