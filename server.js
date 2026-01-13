import express from "express";
import productRouter from './routes/productRoutes.js'
import userRouter from "./routes/userRoutes.js";
import categoryRouter from "./routes/categoryRoutes.js";
import dotenv from 'dotenv';
dotenv.config();

const app = express();

// Middleware
app.use(express.json());


// APIs
app.use('/products', productRouter);
app.use('/users', userRouter);
app.use('/categories', categoryRouter);

const PORT = 7777;

app.listen(PORT, () => {
  console.log(`Girgittonimiz ${PORT}-portida xizmatingizga muntazir`);
});

