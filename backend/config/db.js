import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// GridFS bucket
export let gridFSBucket = null;

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB connected successfully: ${connection.connection.host}`);

        // Initialize GridFS
        gridFSBucket = new mongoose.mongo.GridFSBucket(
            connection.connection.db,
            {
                bucketName: 'bookCovers'
            }
        );

        console.log('GridFS initialized successfully');

    } catch (error) {
        console.error(`MongoDB connection failed: ${error.message}`);
        process.exit(1);
    }
};

export default connectDB;