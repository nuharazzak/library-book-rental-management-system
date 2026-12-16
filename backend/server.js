import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/users',userRoutes);
app.use('/api/books',bookRoutes);
app.use('/api/cart',cartRoutes);
app.use("/api/orders", orderRoutes);

app.get('/',(req,res)=>{
    res.json({
        success: true,
        message: "Welcome to the Library Rental System API"
    });
});

const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();