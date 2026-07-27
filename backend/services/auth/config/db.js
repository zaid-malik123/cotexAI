import mongoose from "mongoose";

const connectDb = async () => {
    try {

        await mongoose.connect(process.env.MONGO_URI);
        console.log("Auth Db connection done !!")
        
    } catch (error) {
        console.log("Db connection error")
    }
}

export default connectDb;