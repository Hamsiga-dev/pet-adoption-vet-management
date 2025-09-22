import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Protect middleware to verify JWT token from the Authorization header
export const protect = async (req, res, next) => {
  let token;

  // Get the token from the Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1]; // Extract token after "Bearer"
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    // Decode the token and find the user
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify the token
    req.user = await User.findById(decoded.id).select("-password"); // Attach user to the request object

    next(); // Proceed to the next middleware or route handler
  } catch (error) {
    res.status(401).json({ message: "Not authorized, token failed" });
  }
};
