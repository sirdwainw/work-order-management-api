import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import {
  getWorkOrders,
  getWorkOrderById,
  createWorkOrder,
  updateWorkOrder,
  deleteWorkOrder,
} from "../controllers/workOrders.controller.js";

const router = express.Router();

// All work-order routes are protected
router.use(authenticateToken);

router.get("/", getWorkOrders);
router.get("/:id", getWorkOrderById);
router.post("/", createWorkOrder);
router.put("/:id", updateWorkOrder);
router.delete("/:id", deleteWorkOrder);

export default router;
