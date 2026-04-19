const express = require("express");
const router = express.Router();

const postController = require("../controllers/postController");
const protect = require("../middleware/authMiddleware");

// 🔥 ADD THIS LINE
const upload = require("../middleware/upload");

// POSTS
// 🔥 ADD upload.single("image") HERE
router.post("/", protect, upload.single("image"), postController.createPost);

router.get("/", protect, postController.getPosts);
router.put("/like/:id", protect, postController.likePost);
router.post("/comment/:id", protect, postController.commentPost);
router.delete("/:id", protect, postController.deletePost);

// 🔥 DELETE COMMENT
router.delete(
  "/comment/:postId/:commentId",
  protect,
  postController.deleteComment
);

module.exports = router;