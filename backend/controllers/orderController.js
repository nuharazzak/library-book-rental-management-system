import Book from "../models/Book.js";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import handleError from "../utils/errorHandler.js";
import sendEmail from "../utils/sendEmail.js";

export const checkout = async (req, res)=>{
    try{
        const cart = await Cart.findOne({
            user:req.user._id

        }).populate("items.book");

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Your cart is empty"
            });
        }
        let totalAmount = 0;
        const orderItems = [];

         for (const item of cart.items) {

            const book = item.book;

            if (!book) {
                return res.status(404).json({
                    success: false,
                    message: "Book not found"
                });
            }

            if (item.quantity > book.availableCopies) {
                return res.status(400).json({
                    success: false,
                    message: `${book.title} has insufficient copies`
                });
            }

            const rentalFee = book.rentalFee;

            totalAmount += rentalFee * item.quantity;

            orderItems.push({
                book: book._id,
                quantity: item.quantity,
                rentalFee
            });
        }

         const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 7);

        const order = await Order.create({
            user:req.user._id,
            items:orderItems,
            totalAmount,
            dueDate,
            status:"Active"

        });

          for (const item of cart.items) {
            await Book.findByIdAndUpdate(
                item.book._id,
                {
                    $inc: {
                        availableCopies: -item.quantity
                    }
                }
            );
        }

        
        cart.items = [];
        await cart.save();

        try {
        await sendEmail(
            req.user.email,
            "Library Rental - Order Confirmation",
            `Hello ${req.user.name},

            Your book rental order has been successfully placed!

            Order ID: ${order._id}

            Total Amount: ${order.totalAmount}

            Due Date: ${order.dueDate.toDateString()}

            Thank you for using our Library Rental System!`
                );
        } catch (emailError) {
            console.log("Email sending failed:", emailError.message);
        }


        return res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order
        });

    }
    catch(error){
         return handleError(res, error);
    }
}

export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user._id
        })
        .populate("items.book")
        .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });
        

    } catch (error) {
        return handleError(res, error);
    }
};

