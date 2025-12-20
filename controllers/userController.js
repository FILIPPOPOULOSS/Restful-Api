const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

const signToken = id => jwt.sign({ id }, 'mysecretkey', { expiresIn: '1h' });

// Register
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ status: 'fail', message: 'Provide username and password' });
    }

    const newUser = await User.create({ username, password });
    res.status(201).json({ status: 'success', message: 'User registered successfully' });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ status: 'fail', message: 'Provide username and password' });
    }

    const user = await User.findOne({ username });
    if (!user || !(await user.correctPassword(password))) {
      return res.status(401).json({ status: 'fail', message: 'Incorrect username or password' });
    }

    const token = signToken(user._id);
    res.status(200).json({ status: 'success', token });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};
