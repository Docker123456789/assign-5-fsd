import express from "express";
import User from "../models/User.js";
const router = express.Router();

// Create a new user
router.post("/", async (req, res) => {
  try {
    const { name, email, password, bio, contact } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists!" });

    const user = new User({ name, email, password, bio, contact });
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all users
router.get("/", async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

// Get single user
router.get("/:id", async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

// Update user
router.put("/:id", async (req, res) => {
  const { name, bio, contact, avatar } = req.body;
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { name, bio, contact, avatar },
    { new: true }
  ).select("-password");
  res.json(user);
});

// Delete user
router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted successfully" });
});

export default router;
