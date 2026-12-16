import mongoose from "mongoose";


const orderItemSchema = new mongoose.Schema({
    book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    rentalFee: {
        type: Number,
        required: true,
        min: 0
    }
});


const orderSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    items: {
        type: [orderItemSchema],
        required: true,
        validate: {
            validator: items => items.length > 0,
            message: "An order must contain at least one book"
        }
    },

    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },

    orderDate: {
        type: Date,
        default: Date.now
    },

    dueDate: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: [
            "Pending",
            "Active",
            "Returned",
            "Cancelled",
            "Overdue"
        ],
        default: "Pending"
    }

}, {
    timestamps: true
});

const Order = mongoose.model("Order", orderSchema);

export default Order;