const jwt = require('jsonwebtoken');
const Member = require('../models/Member');

exports.register = async (req, res) => {
  const { username, email, password } = req.body;

  const member = await Member.create({ username, email, password });

  const token = jwt.sign(
    { id: member._id },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  res.status(201).json({
    token,
    _id: member._id,
    username: member.username,
    email: member.email
  });
};
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const member = await Member.findOne({ email }).select('+password');

  if (!member)
    return res.status(401).json({ message: 'Email không tồn tại' });

  // 👇 CHẶN TÀI KHOẢN BỊ ẨN
  if (!member.status) {
    return res.status(403).json({
      message: 'Tài khoản hiện đang bị ẩn'
    });
  }

  const isMatch = await member.matchPassword(password);

  if (!isMatch)
    return res.status(401).json({ message: 'Sai mật khẩu' });

  const token = jwt.sign(
    { id: member._id },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  res.json({
    token,
    _id: member._id,
    username: member.username,
    email: member.email
  });
};