const jwt = require('jsonwebtoken');

exports.protect = (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) return res.status(401).json({ status: 'fail', message: 'You are not logged in!' });

  try {
    const decoded = jwt.verify(token, 'mysecretkey');
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ status: 'fail', message: 'Invalid token!' });
  }
};
