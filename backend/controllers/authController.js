import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d", // Token expires in 30 days
  });
};

// Register User
export const registerUser = async (req, res) => {
  const { name, email, password, avatar } = req.body;

  try {
    // Check if the user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create new user
    const user = await User.create({
      name,
      email,
      password,
      avatar,
    });

    // Generate JWT token
    const token = generateToken(user._id);

    // Set token in cookie
    res.cookie("token", token, {
      httpOnly: true, // Prevent access to cookie via JavaScript
      secure: process.env.NODE_ENV === "production", // Only send over HTTPS in production
      maxAge: 30 * 24 * 60 * 60 * 1000, // Token expires in 30 days
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      role: user.role,
      token, // Send token for confirmation
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Login User
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    // Check if user exists and password matches
    if (user && (await user.matchPassword(password))) {
      // Generate JWT token
      const token = generateToken(user._id);

      // Set token in cookie
      res.cookie("token", token, {
        httpOnly: true, // Prevent access to cookie via JavaScript
        secure: process.env.NODE_ENV === "production", // Only send over HTTPS in production
        maxAge: 30 * 24 * 60 * 60 * 1000, // Token expires in 30 days
      });

      res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        token, // Send token for confirmation
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const logoutUser = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });
  res.status(200).json({ message: "Logged out successfully" });
};
