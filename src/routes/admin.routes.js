import express from "express";
import { authenticateToken, requireAdmin } from "../middleware/auth.js";
import {
  getAllWorkOrders,
  adminUpdateWorkOrder,
  adminDeleteWorkOrder,
} from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/work-orders", authenticateToken, requireAdmin, getAllWorkOrders);
router.put(
  "/work-orders/:id",
  authenticateToken,
  requireAdmin,
  adminUpdateWorkOrder
);
router.delete(
  "/work-orders/:id",
  authenticateToken,
  requireAdmin,
  adminDeleteWorkOrder
);

export default router;
