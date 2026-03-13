const User = require("../models/User");

exports.createUser = async (req, res) => {
    
        const {name, email, password, phone} = req.body;
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: "user already exists"});
        const user = await User.create({ name, email, password, phone });

        res.status(201).json({
             _id:user._id,
             name:user.name,
             email:user.email,
            });
};

exports.getUsers = async (req,res) => {
    
       const users =  await User.find().select("-password");
       res.json(users);

};

exports.getUser = async (req,res) => {
    
        const user = await User.findById(req.params.id).select("-password"); 
        if (!user) return res.status(404).json({ message:"user not found" });
        
        res.json(user);
    
    };

exports.updateUser = async (req,res) => {
    
         const user = await User.findById(req.params.id);
         console.log(user);
          if (!user) return res.status(404).json({ message:"user not found" });
          const {name,email,phone} = req.body;
          user.name = name || user.name;
          user.email = email || user.email;
          user.phone = phone || user.phone;
          
          const updateUser = await user.save();
          res.json({
            _id:user._id,
            name:user.name,
            email:user.email,
            phone:user.phone,
          });
    
    
};

exports.deleteUser = async (req,res) => {
  try {
       const user = await User.findByIdAndDelete(req.params.id);
       res.json({ message : "user has been deleted successfully"});
  }
  catch (error) {
    res.status(500).json({ 'error' : error.message });
  }
}


exports.followUser = async(req,res) => {
  if (req.user._id.toString() == req.params.id){
    return res.status(400).json({ message: "you cannot follow yourself"})
  }
   const userToFollow = await User.findById(req.params.id);
   const currentUser = await User.findById(req.user._id);

   if(!userToFollow.followers.includes(req.user._id)){
    userToFollow.followers.push(req.user._id);
    currentUser.following.push(req.params.id);

    await userToFollow.save()
    await currentUser.save()
   }
   res.json({ message: "User followed" });

};

exports.unfollowUser = async(req,res) => {
  const userToUnfollow = await User.findById(req.params.id);
  const currentUser = await User.findById(req.user._id);

  userToUnfollow.followers = userToUnfollow.followers.filter(id => id.toString() !== req.user._id.toString() );
   await userToUnfollow.save();
  await currentUser.save();

  res.json({ message: "User unfollowed" });
}