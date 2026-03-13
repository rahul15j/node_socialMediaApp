const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
    createPost,
    getPosts,
    likePost,
    unlikePost,
    commentPost
} = require("../controllers/postController")

router.post("/", protect, createPost);
router.get("/", protect, getPosts);
router.put("/:id/like", protect, likePost);
router.put("/:id/unlike", protect, unlikePost);
router.post("/:id/comment", protect, commentPost);

module.exports = router;



// const express = require("express");
// const router = express.Router();
// const protect = require("../middleware/authMiddleware");

// const {
//     createPost,
//     getPosts,
//     likePost,
//     unlikePost,
//     commentPost
// } = require("../controllers/postController");

// router.post("/", protect, createPost);
// router.get("/", protect, getPosts);
// router.put("/:id/like", protect, likePost);
// router.put("/:id/unlike", protect, unlikePost);
// router.post("/:id/comment", protect, commentPost);

// module.exports = router;