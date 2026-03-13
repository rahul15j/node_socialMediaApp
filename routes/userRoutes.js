// const express = require('express');
// const protect = require("../middleware/authMiddleware.js")
// const router = express.Router();
// const { createUser, getUsers, getUser, updateUser, deleteUser } = require("../controllers/userController");
   

// router.use(protect);    // All user routes are protected

// router.post("/",createUser)
// router.get("/",getUsers)
// router.get("/:id",getUser)
// router.put("/:id",updateUser)
// router.delete("/:id",deleteUser)



// module.exports = router;


const express = require('express');
const protect = require("../middleware/authMiddleware.js");
const router = express.Router();
const { createUser, getUsers, getUser, updateUser, deleteUser,followUser,
  unfollowUser } = require("../controllers/userController");

router.post("/", protect, createUser);
router.get("/", protect, getUsers);
router.get("/:id", protect, getUser);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, deleteUser);
router.put("/:id/follow", protect, followUser);
router.put("/:id/unfollow", protect, unfollowUser);

module.exports = router;



