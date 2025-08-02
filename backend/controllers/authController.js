// import bcrypt from 'bcryptjs';
// import User from '../models/User.js';
// import jwt from 'jsonwebtoken';


// // ✅ SIGNUP
// export const signup = async (req, res) => {
//   const { name, email, password } = req.body;

//   try {
//     const userExists = await User.findOne({ email });
//     if (userExists) return res.status(400).json({ message: 'User already exists' });

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newUser = new User({ name, email, password: hashedPassword });
//     await newUser.save();

//     res.status(201).json({ message: 'Signup successful' });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error', error: err.message });
//   }
// };

// // ✅ LOGIN
// export const login = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await User.findOne({ email });
//     if (!user) return res.status(404).json({ message: 'User not found' });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

//     res.status(200).json({
//       message: 'Login successful',
//       user: { name: user.name, email: user.email }
//     });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error', error: err.message });
//   }
// };

// // authController.js

// export const getProfile = async (req, res) => {
//   try {
//     const token = req.headers.authorization?.split(" ")[1];

//     if (!token) {
//       return res.status(400).json({ success: false, message: "No token provided" });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const user = await User.findById(decoded.id).select("username email");

//     if (!user) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     res.json({ success: true, username: user.username, email: user.email });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Failed to fetch user", error: err.message });
//   }
// };


// ===== 1. UPDATE authController.js =====

import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// ✅ SIGNUP (unchanged)
export const signup = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: 'Signup successful' });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// ✅ FIXED LOGIN - Now creates and returns JWT token
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    // ✅ CREATE JWT TOKEN with 'userId' to match your middleware
    const token = jwt.sign(
      { userId: user._id, email: user.email }, 
      process.env.JWT_SECRET, 
      { expiresIn: '24h' }
    );

    console.log('Login successful, token created for user:', user.name); // Debug

    res.status(200).json({
      message: 'Login successful',
      token, // ✅ Return token to frontend
      user: { name: user.name, email: user.email }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// ✅ FIXED getProfile - Simplified since middleware already gets user
export const getProfile = async (req, res) => {
  try {
    // ✅ req.user is already available from your middleware
    const user = req.user;

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    console.log('Profile fetched for user:', user.name); // Debug

    // ✅ Return user data (map 'name' to 'username' for frontend)
    res.json({ 
      success: true, 
      username: user.name, // ✅ Your schema uses 'name' field
      email: user.email,
      id: user._id
    });
  } catch (err) {
    console.error('Profile fetch error:', err);
    res.status(500).json({ success: false, message: "Failed to fetch user", error: err.message });
  }
};