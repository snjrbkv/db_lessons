import express from "express";
import {
  createNewProduct,
  deleteProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
} from "../controllers/productController.js";
import { auth } from "../middlewares/authMiddleware.js";
const productRouter = express.Router();

productRouter.use(auth)

productRouter.get("/", getAllProducts);
productRouter.get("/:id", getSingleProduct);
productRouter.post("/", createNewProduct);
productRouter.put("/:id", updateProduct);
productRouter.delete("/:id", deleteProduct);

export default productRouter;
