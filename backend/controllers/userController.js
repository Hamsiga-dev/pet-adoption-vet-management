// controllers/userController.js
import User from "../models/User.js";

// Get current logged-in user details
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password"); // Fetch user details excluding password
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Send user details as response
    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
