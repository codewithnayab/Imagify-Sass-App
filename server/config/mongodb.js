import mongoose from "mongoose";

let isConnected = false;

const connectDB = async () => {
    if (isConnected || mongoose.connection.readyState === 1) {
        return;
    }
    
    mongoose.connection.on("connected", () => {
        isConnected = true;
        console.log("DB Connected");
    });

    await mongoose.connect(`${process.env.MONGODB_URI}/Text-to-image`);
};

export default connectDB;
