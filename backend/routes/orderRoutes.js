import express from "express";

import authSeller from "../middleware/authSeller.js";
import { authUser } from "../middleware/authUser.js";

import {
  getAllOrders,
  getUserOrders,
  placeOrderCOD,
  cancelOrder,
  updateOrderStatus,
  assignDeliveryBoy,
  returnOrder,
  rateOrder,
  approveReturn,
} from "../controllers/orderController.js";

const router = express.Router();

// USER
router.post("/cod", authUser, placeOrderCOD);
router.get("/user", authUser, getUserOrders);
router.post("/cancel", authUser, cancelOrder);
router.post("/return", authUser, returnOrder);
router.post("/rate", authUser, rateOrder);

// SELLER / ADMIN
router.get("/seller", authSeller, getAllOrders);
router.post("/update-status", authSeller, updateOrderStatus);
router.post("/assign-delivery-boy", authSeller, assignDeliveryBoy);
router.post("/approve-return", authSeller, approveReturn);

export default router;