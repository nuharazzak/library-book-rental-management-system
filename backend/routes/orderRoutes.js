import express from "express";
import { checkout,getMyOrders } from "../controllers/orderController.js";
import {protect} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/checkout", protect, checkout);
router.get("/my-orders", protect, getMyOrders);


export default router;