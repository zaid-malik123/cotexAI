import mongoose from "mongoose";

const userSchema = mongoose.Schema({

    name: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    
    avatar: { 
        type: String
    },

    firebaseId: {
        type: String,
        required: true,
        unique: true
    },

}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;