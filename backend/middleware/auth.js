const jwt = require('jsonwebtoken');
const Member = require('../models/Member');

const protect = async (req, res, next) => {
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await Member.findById(decoded.id).select('-password');

      if (!req.user)
        return res.status(401).json({ message: 'Không tìm thấy member' });

      next();
    } catch (err) {
      return res.status(401).json({ message: 'Token không hợp lệ' });
    }
  } else {
    return res.status(401).json({ message: 'Không có token' });
  }
};

module.exports = protect;