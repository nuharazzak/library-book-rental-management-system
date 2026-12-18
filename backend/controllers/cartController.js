import mongoose from "mongoose";
import Book from "../models/Book.js";
import Cart from "../models/Cart.js";
import handleError from "../utils/errorHandler.js";

export const addToCart = async (req,res)=>{
    try{
         const {bookId} = req.body;

    const quantity = req.body.quantity === undefined 
                    ? 1 
                    : Number(req.body.quantity);

        if(!mongoose.isValidObjectId(bookId)){
            return res.status(400).json({
                success:false,
                message:'Invalid Book ID'

            });
        }

        if(!Number.isInteger(quantity)||quantity < 1){
            return res.status(400).json({
                status:false,
                message:'Quantity must be an integer'

            });
        }

        const book = await Book.findById(bookId);

        if(!book){
            return res.status(400).json({
                status:false,
                message:'Book not found'
            });
        }

        let cart = await Cart.findOne({
            user:req.user._id
        });

        const existingItem = cart
            ? cart.items.find(
                item => item.book.toString() === bookId
            )
            : null;

        const newQuantity = existingItem
            ? existingItem.quantity + quantity
            : quantity;

        
        if (newQuantity > book.availableCopies) {
            return res.status(400).json({
                success: false,
                message: `Only ${book.availableCopies} copies are available`
            });
        }

        if(!cart){
            cart = new Cart({
                user :req.user._id,
                items: []
            });
        }

        if(existingItem){
            existingItem.quantity = newQuantity;

        }else{
            cart.items.push({
                book:bookId,
                quantity

            });
        }
        await cart.save();

        await cart.populate("items.book");

        return res.status(200).json({
            success:true,
            message:'Book added to cart successfully'
        });

    }
    catch(error){
        return handleError(res,error)

    }

};

export const getCart = async(req,res)=>{
    try{
        const cart = await Cart.findOne({
            user:req.user._id,

        }).populate('items.book');

        if(!cart){
            return res.status(200).json({
                success:false,
                message:'The cart is empty',
                cart:{
                    items:[]
                }
            });
        }
        return res.status(200).json({
            success:true,
            cart
        });
    }
    catch(error){
        return handleError(res,error);
    }
}

export const updateCartItem = async (req, res) => {
    try {

        const { bookId } = req.params;
        const { quantity } = req.body;

        
        if (!mongoose.isValidObjectId(bookId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Book ID"
            });
        }

        
        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a positive integer"
            });
        }

        
        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        
        if (quantity > book.availableCopies) {
            return res.status(400).json({
                success: false,
                message: `Only ${book.availableCopies} copies are available`
            });
        }

       
        const cart = await Cart.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        const item = cart.items.find(
            item => item.book.toString() === bookId
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Book not found in cart"
            });
        }

        
        item.quantity = quantity;

        await cart.save();

        await cart.populate("items.book");

        return res.status(200).json({
            success: true,
            message: "Cart quantity updated successfully",
            cart
        });

    } catch (error) {
        return handleError(res, error);
    }
};

export const removeCartItem = async (req, res) => {
    try {

        const { bookId } = req.params;

        
        if (!mongoose.isValidObjectId(bookId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Book ID"
            });
        }

        const cart = await Cart.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        
        const existingItem = cart.items.find(
            item => item.book.toString() === bookId
        );

        if (!existingItem) {
            return res.status(404).json({
                success: false,
                message: "Book not found in cart"
            });
        }

        
        cart.items = cart.items.filter(
            item => item.book.toString() !== bookId
        );

        await cart.save();

       
        await cart.populate("items.book");

        return res.status(200).json({
            success: true,
            message: "Book removed from cart successfully",
            cart
        });

    } catch (error) {
        return handleError(res, error);
    }
};



    
