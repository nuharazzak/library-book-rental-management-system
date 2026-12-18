import Book from '../models/Book.js';
import handleError from '../utils/errorHandler.js';
import { gridFSBucket } from '../config/db.js';


  //create books
export const createBook = async (req,res)=>{
    try{
        const {
            title,
            author,
            description,
            category,
            format,
            availableCopies,
            totalCopies
        } = req.body;

        if(
            !title ||
            !author ||
            !description ||
            !category ||
            !format ||
            availableCopies === undefined ||
            totalCopies === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }
       
         const book = await Book.create({
            title,
            author,
            description,
            category,
            format,
            availableCopies,
            totalCopies

         });
         return res.status(201).json({
            success:true,
            message:'Book created successfully',
            book
         });

    }

    catch(error){
        return handleError(res,error);

    }

};

//get all books
export const getAllBooks = async (req, res)=>{
    try{
        const {
            search, 
            category, 
            format, 
            available,
            page = 1,
            limit = 10
                } = req.query;
        
        const currentPage = Math.max(1, parseInt(page, 10) || 1);
        const booksPerPage = Math.min(
            100,
            Math.max(1, parseInt(limit, 10) || 10)
        );

        // Calculate skip value
        const skip = (currentPage - 1) * booksPerPage;


        let filter = {};
        
        if(search){
            filter.$or = [
                {
                    title:{$regex:search,$options:'i'}
                },
                {
                    author:{$regex:search,$options:'i'}
                }

            ];
        }
        //filter by category
        if(category){
            filter.category = category;
        }
        //filter by format
        if(format){
            filter.format = format;
        }
        //filter by availability
        if(available === 'true'){
            filter.availableCopies = {$gt:0};
        }

         // Get books with pagination
        const books = await Book.find(filter)
            .skip(skip)
            .limit(booksPerPage);

        // Count total matching books
        const totalBooks = await Book.countDocuments(filter);

        // Calculate total pages
        const totalPages = Math.ceil(totalBooks / booksPerPage);

        
        return res.status(200).json({
            success:true,
             pagination: {
                currentPage,
                totalPages,
                totalBooks,
                limit: booksPerPage
            },
            books,
           
        });

    }
    catch(error){
        return handleError(res,error);
    }

};

//get Book by ID
export const getBookById = async (req,res)=>{
    try{
        const book = await Book.findById(req.params.id);
        if(!book){
            return res.status(404).json({
                success:false,
                message:'Book not found'
            });
        }
        return res.status(200).json({
            success:true,
            book
        });
    }
    catch(error){
        return handleError(res,error);
    }

};

//Update Book by ID
export const updateBook = async (req,res)=>{
    try{
       const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,{
                new:true,
                runValidators:true
            }
        );

        if(!book){
            return res.status(404).json({
                success:false,
                message:'Book not found'
            });
        }
        return res.status(200).json({
            success:true,
            message:'Book Updated Successfully',
            book
        });

    }
    catch(error){
        return handleError(res,error);
    }

};

export const deleteBook = async (req,res)=>{
    try{
        const book = await Book.findByIdAndDelete(req.params.id);

        if(!book){
            return res.status(404).json({
                success:false,
                message:'Book not found'
            });
        }

        return res.status(200).json({
            success:true,
            message:'Book deleted successfully'
        })

    }
    catch(error){
        return handleError(res,error);
    }

};

// Upload book cover image
export const uploadBookCover = async (req, res) => {
    try {

        const { id } = req.params;

        // Check whether the book exists
        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        // Check whether an image was uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload a book cover image'
            });
        }

        // Check GridFS availability
        if (!gridFSBucket) {
            return res.status(500).json({
                success: false,
                message: 'GridFS is not initialized'
            });
        }

        // Upload image to GridFS
        const uploadStream = gridFSBucket.openUploadStream(
            req.file.originalname,
            {
                contentType: req.file.mimetype,
                metadata: {
                    bookId: book._id
                }
            }
        );

        uploadStream.end(req.file.buffer);

        // Wait for upload completion
        await new Promise((resolve, reject) => {
            uploadStream.on('finish', resolve);
            uploadStream.on('error', reject);
        });

        // Save GridFS image ID in Book model
        book.coverImage = uploadStream.id;

        await book.save();

        return res.status(200).json({
            success: true,
            message: 'Book cover uploaded successfully',
            coverImage: uploadStream.id
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// Get book cover image from GridFS
export const getBookCoverImage = async (req, res) => {
    try {

        const { id } = req.params;

        // Find book
        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        // Check whether book has a cover image
        if (!book.coverImage) {
            return res.status(404).json({
                success: false,
                message: 'Book cover image not found'
            });
        }

        // Check GridFS availability
        if (!gridFSBucket) {
            return res.status(500).json({
                success: false,
                message: 'GridFS is not initialized'
            });
        }

        // Find image metadata in GridFS
        const files = await gridFSBucket
            .find({ _id: book.coverImage })
            .toArray();

        if (!files.length) {
            return res.status(404).json({
                success: false,
                message: 'Image not found in GridFS'
            });
        }

        const file = files[0];

        // Set response headers
        res.set('Content-Type', file.contentType || 'application/octet-stream');

        res.set('Content-Disposition', 'inline');

        // Create download stream
        const downloadStream = gridFSBucket.openDownloadStream(
            book.coverImage
        );

        downloadStream.on('error', (error) => {
            if (!res.headersSent) {
                return res.status(500).json({
                    success: false,
                    message: 'Error retrieving book cover'
                });
            }

            res.destroy(error);
        });

        // Send image to browser
        downloadStream.pipe(res);

    } catch (error) {
        return handleError(res, error);
    }
};

