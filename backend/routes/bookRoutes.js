import express from 'express';;
import{createBook,
getAllBooks,
getBookById,
updateBook,
deleteBook,
} from'../controllers/bookController.js';

import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();


//public routes
router.get('/',getAllBooks);

router.get('/:id',getBookById);

//Admin only routes

router.post('/',protect, adminOnly, createBook);

router.put('/:id',protect, adminOnly, updateBook);

router.delete('/:id',protect, adminOnly, deleteBook);

export default router;