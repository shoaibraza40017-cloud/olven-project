import express from "express";
import upload from "../middleware/upload.js";
import authUser from "../middleware/auth.js";
import adminAuth from "../middleware/adminAuth.js";
import { createCustomPayment, verifyCustomOrder, placeCustomCodOrder, listCustomOrders, listMyCustomOrders, updateCustomOrderDelivery } from "../controllers/customOrderController.js";

const router = express.Router();
router.post("/payment", authUser, createCustomPayment);
 router.post("/cod", authUser, upload.array("designImages", 5), placeCustomCodOrder);
router.post("/verify", authUser, upload.array("designImages", 5), verifyCustomOrder);
router.get("/admin/list", adminAuth, listCustomOrders);
router.patch("/admin/delivery", adminAuth, updateCustomOrderDelivery);
router.get("/my-orders", authUser, listMyCustomOrders);

export default router;
