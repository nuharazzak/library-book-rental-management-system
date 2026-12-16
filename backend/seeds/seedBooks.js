import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Book from '../models/Book.js';
import books from './bookData.js';

const seedBooks = async ()=>{
    try{
        await connectDB();

        console.log('Connected to MongoDB');

        const existingBooks = await Book.countDocuments();
        if(existingBooks > 0){
            console.log('Books already seeded');
            return;
        }

        //insert books into the database
        const insertedBooks = await Book.insertMany(books);
        console.log(`${insertedBooks.length}Books inserted successfully`);
    }
    
       catch (error) {
        console.error('Error seeding books:', error.message);
        process.exitCode = 1;

    }finally{
       await mongoose.connection.close();
        console.log('MongoDB connection closed');
    }
};

seedBooks();