// const post = require("../models/Post");
// exports.createPost = async(req,res) => {
//   try{
//     const post = await post.create({
//        content:req.body.content,
//        image:req.body.image,
//        createdby:req.user.id
//     });
//     res.status(201).json(post);
//   }
//   catch (error) {
//      res.status(500).json({ message: error.message })
//   }
// };

// exports.getPosts = async(req,res) => {
//     try{
//        const posts = post.find().populate("createdby", "name email").sort({ createdAt:-1 });
//        res.json(posts)
//     } catch (error) {
//         res.status(500).json({ message: error.message})
//     }
// };

// exports.likePost = async(req, res) => {
//     const post = await Post.findById(req.params.id);

//     if(!post.likes.includes(req.user._id)){
//         post.likes.push(req.user._id);
//         await post.save();
//     }
//     res.json({message: "post liked"});
// };

// exports.unlikePost = async(req, res) => {
//     const post = await post.findById(req.params.id);
//     post.likes = post.likes.filter(
//         id => id.toString() !== req.user._id.toString()
//     );
//     await post.save()
//     res.json({ message: "post unliked" })
// }

// exports.commentPost = async(req,res) => {
//     const post = await Post.findById(req.params.id);
//     post.comments.push({
//         user: req.user._id,
//         text: req.body.text
//     });
//     await post.save();
//     res.json({ message: "comment added" });
// };


const Post = require("../models/Post");

// CREATE POST
exports.createPost = async (req, res) => {
  try {

    const post = await Post.create({
      content: req.body.content,
      image: req.body.image,
      createdBy: req.user._id
    });

    res.status(201).json(post);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET POSTS
exports.getPosts = async (req, res) => {
  try {

    const posts = await Post.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.json(posts);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// LIKE POST
exports.likePost = async (req, res) => {

  const post = await Post.findById(req.params.id);

  if (!post.likes.includes(req.user._id)) {
    post.likes.push(req.user._id);
    await post.save();
  }

  res.json({ message: "Post liked" });
};


// UNLIKE POST
exports.unlikePost = async (req, res) => {

  const post = await Post.findById(req.params.id);

  post.likes = post.likes.filter(
    id => id.toString() !== req.user._id.toString()
  );

  await post.save();

  res.json({ message: "Post unliked" });
};


// COMMENT POST
exports.commentPost = async (req, res) => {

  const post = await Post.findById(req.params.id);

  post.comments.push({
    user: req.user._id,
    text: req.body.text
  });

  await post.save();

  res.json({ message: "Comment added" });

};