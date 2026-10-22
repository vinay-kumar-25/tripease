//making the module 
import mongoose from "mongoose";
import passportLocalMongoose from "passport-local-mongoose";
const UserSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
    },
})

UserSchema.plugin(passportLocalMongoose.default)

const User = mongoose.model("User",UserSchema);

export default User;