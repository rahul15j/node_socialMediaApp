const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    
        name  : { type : String, required : true },
        email : { type : String, required : true, unique : true },
        password : { type : String, required : true },
        phone : { type : String }

    });

    userSchema.pre("save", async function() {
       if (!this.isModified("password")) return;
       const salt = await bcrypt.genSalt(10);
       this.password = await bcrypt.hash(this.password, salt)
    //    next();
    });

    userSchema.methods.matchPassword = async function(password){
        return await bcrypt.compare(password, this.password);
    };


//    userSchema.pre("save", async function (next) {
//   // Agar password modify nahi hua to seedha next()
//   if (!this.isModified("password")) {
//     return next();
//   }

//   try {
//     const salt = await bcrypt.genSalt(10);
//     this.password = await bcrypt.hash(this.password, salt);
//     return next();       // <-- THIS IS REQUIRED
//   } catch (error) {
//     return next(error);  // Error pass to mongoose
//   }
// });
 
// userSchema.methods.matchPassword = async function(password){
//         return await bcrypt.compare(password, this.password);
//     };

module.exports = mongoose.model('User', userSchema);