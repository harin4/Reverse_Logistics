const User = require('../models/User.model');

exports.login = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    // 🔍 Check if user exists
    let user = await User.findOne({ email });

    // 🆕 If NOT exists → create new user
    if (!user) {
      user = await User.create({
        name: name || "New User",
        email,
        password,
        role: 'customer'
      });

      return res.status(201).json({
        message: "User created & logged in",
        user
      });
    }

    // 🔐 If exists → check password
    if (user.password !== password) {
      return res.status(401).json({
        message: "Invalid credentials"
      });
    }

    // ✅ Update last login time
    user.lastLogin = new Date();
    await user.save();

    return res.status(200).json({
      message: "Login successful",
      user
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error"
    });
  }
};