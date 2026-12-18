import express from 'express';;
import{createBook,
getAllBooks,
getBookById,
updateBook,
deleteBook,
uploadBookCover,
getBookCoverImage
} from'../controllers/bookController.js';
import upload from '../middleware/uploadMiddleware.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();


//public routes
router.get('/',getAllBooks);

router.get('/:id',getBookById);

router.get('/:id/cover', getBookCoverImage);

//Admin only routes

router.post('/',protect, adminOnly, createBook);

router.put('/:id',protect, adminOnly, updateBook);

router.delete('/:id',protect, adminOnly, deleteBook);

router.put(
    '/:id/cover',
    protect,
    adminOnly,
    upload.single('coverImage'),
    uploadBookCover
);

export default router;