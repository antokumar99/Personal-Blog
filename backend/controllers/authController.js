const bcrypt = require("bcryptjs");
const User = require("../models/userModel");
const generateToken = require("../utils/generateToken");

exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  User.createUser(name, email, hashed, (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "User Created" });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  User.findUserByEmail(email, (err, user) => {
    if (err) return res.status(500).json(err);
    if (!user) return res.status(400).json("User not found");
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) return res.status(500).json(err);
      if (!isMatch) return res.status(400).json("Invalid credentials");
      const token = generateToken(user.id);
      res.json({ token });
    });
  });
};
