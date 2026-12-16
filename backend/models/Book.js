import mongoose from "mongoose";

const bookSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Book title is required'],
            trim: true
        },

        author: {
            type: String,
            required: [true, 'Author name is required'],
            trim: true
        },

        description: {
            type: String,
            required: [true, 'Book description is required']
        },

        coverImage: {
            type: mongoose.Schema.Types.ObjectId,
            default: null
        },

        category: {
            type: String,
            required: [true, 'Book category is required'],
            enum: ['Fiction', 'Non-Fiction', 'Academic', 'Comics']
        },

        format: {
            type: [{
                type: String,
                enum: ['Hardcover', 'Paperback', 'E-Book']
            }],
            required: true,
            validate: {
                validator: formats => formats.length > 0,
                message: 'At least one book format is required'
            }
        },

        availableCopies: {
            type: Number,
            required: true,
            default: 0,
            min: 0
        },

        totalCopies: {
            type: Number,
            required: true,
            default: 0,
            min: 0
        },
        rentalFee: {
            type: Number,
            required: true,
            default: 0,
            min: 0
}
    },
    {
        timestamps: true
    }
);

const Book = mongoose.model('Book',bookSchema);
export default Book;