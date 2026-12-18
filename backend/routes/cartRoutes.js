import express from "express";
import { addToCart, getCart, updateCartItem, removeCartItem } from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addToCart);
router.get("/",protect,getCart);
router.put("/:bookId", protect, updateCartItem);
router.delete("/:bookId", protect, removeCartItem);



export default router;