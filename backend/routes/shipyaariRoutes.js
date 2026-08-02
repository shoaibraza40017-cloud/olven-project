import express from "express";
import { loginShipyaari, fetchAwb, createOrder, createDraftOrder, fetchInvoice, fetchLabel, fetchManifest, fetchTracking, fetchServiceability, cancelAwbs, ndrRtoRequest, fetchWeightReconciliation, changeBuyerDetails } from "../controllers/shipyaariController.js";

const router = express.Router();

router.get("/login", loginShipyaari);
router.get("/awb/:jobId", fetchAwb);
router.post("/place-order", createOrder);
router.post("/generate-invoice", fetchInvoice);
router.post("/generate-label", fetchLabel);
router.post("/generate-manifest", fetchManifest);
router.get("/tracking", fetchTracking);
router.post("/check-serviceability", fetchServiceability);
router.post("/cancel-shipment", cancelAwbs);
router.post("/ndr-rto", ndrRtoRequest);
router.post("/weight-reconciliation", fetchWeightReconciliation);
router.post("/change-buyer-details", changeBuyerDetails);
router.post("/draft-order", createDraftOrder);

export default router;