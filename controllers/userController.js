const User = require("../models/User");

const addUser = async (req, res) => {
  try {
    const { name, email, password, role, isActive } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "All required fields must be filled" });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email) || password.length < 6) {
      return res.status(400).json({
        message: "Email must be unique and valid. Password must meet the criteria.",
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        message: "Email must be unique and valid. Password must meet the criteria.",
      });
    }

    const newUser = new User({
      name,
      email,
      password,
      role,
      isActive,
    });

    const savedUser = await newUser.save();

    return res.status(201).json(savedUser);
  } catch (error) {
    if (error.code === 11000 || error.name === "ValidationError") {
      return res.status(400).json({
        message: "Email must be unique and valid. Password must meet the criteria.",
      });
    }

    return res.status(400).json({ message: error.message });
  }
};

module.exports = { addUser };