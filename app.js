const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const startServer = async () => {
  try {
    await mongoose.connect(
      'mongodb+srv://admin:12345678admin@videogamesdb.qudxivm.mongodb.net/videogamesDB'
    );
    console.log('MongoDB connected');

    // Routes
    const usersRoutes = require('./routes/usersRoutes');
    const gamesRoutes = require('./routes/gamesRoutes');

    app.use('/users', usersRoutes);
    app.use('/games', gamesRoutes);

    app.get('/', (req, res) => res.send('Videogames API running'));

    app.listen(3000, () => {
      console.log('Server running on port 3000');
    });
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

startServer();
