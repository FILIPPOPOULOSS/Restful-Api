const mongoose = require('mongoose');
const User = require('../models/userModel');
const connectDB = require('../config/db');

const usersData = [
  { username: 'Admin', password: '123456' },
  { username: 'John', password: 'password' }
];

const populateUsers = async () => {
  try {
    await connectDB();
    await User.deleteMany();
    await User.insertMany(usersData);
    console.log('Users collection populated');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

populateUsers();
