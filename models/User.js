// const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');

// const userSchema = new mongoose.Schema({
    
//         name  : { type : String, required : true },
//         email : { type : String, required : true, unique : true },
//         password : { type : String, required : true },
//         phone : { type : String }
        
//         followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
//         following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
//         }, { timestamps: true });

//        const userSchema = new mongoose.Schema({
//             name: { type: String, required: true },
//             email: { type: String, required: true, unique: true },
//             password: { type: String, required: true, select: false },
//             phone: { type: String },

//             followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
//             following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]

//             }, { timestamps: true });

//     userSchema.pre("save", async function() {
//        if (!this.isModified("password")) return;
//        const salt = await bcrypt.genSalt(10);
//        this.password = await bcrypt.hash(this.password, salt)
//     //    next();
//     });

//     userSchema.methods.matchPassword = async function(password){
//         return await bcrypt.compare(password, this.password);
//     };


// //    userSchema.pre("save", async function (next) {
// //   // Agar password modify nahi hua to seedha next()
// //   if (!this.isModified("password")) {
// //     return next();
// //   }

// //   try {
// //     const salt = await bcrypt.genSalt(10);
// //     this.password = await bcrypt.hash(this.password, salt);
// //     return next();       // <-- THIS IS REQUIRED
// //   } catch (error) {
// //     return next(error);  // Error pass to mongoose
// //   }
// // });
 
// // userSchema.methods.matchPassword = async function(password){
// //         return await bcrypt.compare(password, this.password);
// //     };

// module.exports = mongoose.model('User', userSchema);




// const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');

// const userSchema = new mongoose.Schema(
// {
//     name: { type: String, required: true },

//     email: { type: String, required: true, unique: true },

//     password: { type: String, required: true, select: false },

//     phone: { type: String },

//     followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

//     following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
// },
// { timestamps: true }
// );

// // HASH PASSWORD
// userSchema.pre("save", async function(next) {

//     if (!this.isModified("password")) {
//         return next();
//     }

//     const salt = await bcrypt.genSalt(10);
//     this.password = await bcrypt.hash(this.password, salt);

//     next();
// });

// // MATCH PASSWORD
// userSchema.methods.matchPassword = async function(password) {
//     return await bcrypt.compare(password, this.password);
// };

// module.exports = mongoose.model("User", userSchema);






// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");

// const userSchema = new mongoose.Schema(
// {
//   name: { type: String, required: true },

//   email: { type: String, required: true, unique: true },

//   password: { type: String, required: true, select: false },

//   phone: { type: String },

//   followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

//   following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
// },
// { timestamps: true }
// );

// userSchema.pre("save", async function (next) {

//   if (!this.isModified("password")) {
//     return next();
//   }

//   try {
//     const salt = await bcrypt.genSalt(10);
//     this.password = await bcrypt.hash(this.password, salt);
//     next();
//   } catch (error) {
//     next(error);
//   }

// });

// userSchema.methods.matchPassword = async function (enteredPassword) {
//   return await bcrypt.compare(enteredPassword, this.password);
// };

// module.exports = mongoose.model("User", userSchema);



const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
{
  name: { type: String, required: true },

  email: { type: String, required: true, unique: true },

  password: { type: String, required: true, select: false },

  phone: { type: String },

  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

  following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
},
{ timestamps: true }
);

// HASH PASSWORD
userSchema.pre("save", async function () {

  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);

});

// MATCH PASSWORD
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);