const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const protect = require("../middleware/authMiddleware");
const User = require("../models/User");

// GET CURRENT USER
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user" });
  }
});

// UPDATE PROFILE IMAGE
router.put("/profile-pic", protect, upload.single("image"), async (req, res) => {
  try {
    console.log("FILE:", req.file); // 👈 DEBUG

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const user = await User.findById(req.user.id);

    user.profilePic = req.file.filename;

    await user.save();

    res.json({
      message: "Profile image updated",
      profilePic: user.profilePic,
    });
  } catch (err) {
    console.log("UPLOAD ERROR:", err);
    res.status(500).json({ message: "Error uploading image" });
  }
});


// 🔥✅ NEW: UPDATE FULL PROFILE (USERNAME + IMAGE)
router.put("/update", protect, upload.single("image"), async (req, res) => {
  try {
    const { username } = req.body;

    const user = await User.findById(req.user.id);

    // update username
    if (username) {
      user.username = username;
    }

    // update image if uploaded
    if (req.file) {
      user.profilePic = req.file.filename;
    }

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user,
    });
  } catch (err) {
    console.log("UPDATE ERROR:", err);
    res.status(500).json({ message: "Error updating profile" });
  }
});

module.exports = router;