// const User = require("../models/User");
// const jwt = require("jsonwebtoken");

// const generateToken = (id) => {
//     return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
// };

// exports.signup = async (req,res) => {
//        try {
//            const { name,email,password,phone } = req.body;
//            const userExists = await User.findOne({ email });
//            if (userExists) return res.status(400).json({ message : "user already exists"})

//            const user = await User.create({ name, email, password, phone })
//            res.status(201).json({
//             _id: user._id,
//             name: user.name,
//             email:user.email,
//             token:generateToken(user._id),
//            });
//        }
//        catch (error){
//               res.status(500).json({ message: error.message})
//        }
// }

// exports.login = async (req,res) => {
//     try{
//         const { email, password } = req.body
//         const user = await User.findOne({ email });
//         if (!user) return res.status(401).json({ message: "invalid credentials" });
        
//         const isMatch = await user.matchPassword(password);
//         if (!isMatch) return res.status(401).json({ message : "invalid credentials" })

//             res.json({
//                 _id : user._id,
//                 name : user.name,
//                 email : user.email,
//                 token : generateToken(user._id)

//             });

//     }
//     catch (error){
//         res.status(500).json({ message : error.message });
//     }
// };




const User = require("../models/User");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

exports.signup = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ name, email, password, phone });

    return res.status(201).json({
      message: "Signup successful",
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      token: generateToken(user._id),
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // const user = await User.findOne({ email });
//     const user = await User.findOne({ email }).select("+password");
//     if (!user)
//       return res.status(401).json({ message: "Invalid credentials" });

//     const isMatch = await user.matchPassword(password);
//     if (!isMatch)
//       return res.status(401).json({ message: "Invalid credentials" });

//     return res.json({
//       message: "Login successful",
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       phone: user.phone,
//       token: generateToken(user._id),
//     });
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }

exports.login = async (req, res) => {
  try {

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    user.password = undefined;

    return res.json({
      message: "Login successful",
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      token: generateToken(user._id)
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


