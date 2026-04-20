import expres from "express";
import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import { checkJwt } from "../middleware/authMiddleware.js";
const router = expres.Router();

// Public route - no authentication required
router.get("/", getProducts);

// Protected routes - authentication required only
router.get("/:id", checkJwt, getProduct);
router.post("/", checkJwt, createProduct);
router.put("/:id", checkJwt, updateProduct);
router.delete("/:id", checkJwt, deleteProduct);

export default router;
