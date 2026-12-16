import Book from '../models/Book.js';
import handleError from '../utils/errorHandler.js';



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

