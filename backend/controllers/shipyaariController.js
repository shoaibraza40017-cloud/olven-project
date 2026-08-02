import { generateToken, getAwbFromJobId, placeSingleOrder, placeDraftOrder, generateInvoice, generateLabel,generateManifest, getTracking, checkServiceability, cancelShipment, markNdrRto, getWeightReconciliation, updateBuyerInfo } from "../services/shipyaariService.js";

export const loginShipyaari = async (req, res) => {

    try {

        const data = await generateToken();

        return res.status(200).json(data);

    } catch (err) {

        return res.status(500).json(err);

    }

};

export const fetchAwb = async (req, res) => {
    try {
        const { jobId } = req.params;

        const data = await getAwbFromJobId(jobId);

        return res.status(200).json(data);
    } catch (err) {
        return res.status(500).json(err);
    }
};

export const createOrder = async (req, res) => {
    console.log("===== PLACE ORDER API CALLED =====");
    console.log(req.body);

    try {

        const data = await placeSingleOrder(req.body);

        console.log("Shipyaari Response");
        console.log(data);

        return res.status(200).json(data);

    } catch (err) {

        console.log("ERROR");
        console.log(err);

        return res.status(500).json(err);
    }
};

export const createDraftOrder = async (req, res) => {

    console.log("===== DRAFT ORDER API CALLED =====");
    console.log(JSON.stringify(req.body, null, 2));

    try {

        const data = await placeDraftOrder(req.body);

        console.log("Draft Response");
        console.log(JSON.stringify(data, null, 2));

        return res.status(200).json(data);

    } catch (err) {

        console.log("Draft Error");
        console.log(JSON.stringify(err, null, 2));

        return res.status(500).json(err);

    }

};

export const fetchInvoice = async (req, res) => {

    try {

        const { awbs } = req.body;

        const invoice = await generateInvoice(awbs);

        return res.status(200).json({
            success: true,
            invoiceUrl: invoice.invoiceUrl
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json(err);

    }

};

export const fetchLabel = async (req, res) => {

    try {

        const { awbs } = req.body;

        const pdf = await generateLabel(awbs);

        res.setHeader("Content-Type", "application/pdf");

        res.setHeader(
            "Content-Disposition",
            "inline; filename=label.pdf"
        );

        return res.send(pdf);

    } catch (err) {

        console.log(err);

        return res.status(500).json(err);

    }

};

export const fetchManifest = async (req, res) => {

    try {

        const { awbs } = req.body;

        const pdf = await generateManifest(awbs);

        res.setHeader("Content-Type", "application/pdf");

        res.setHeader(
            "Content-Disposition",
            "inline; filename=manifest.pdf"
        );

        return res.send(pdf);

    } catch (err) {

        console.log(err);

        return res.status(500).json(err);

    }

};

export const fetchTracking = async (req, res) => {

    try {

        const { trackingNo } = req.query;

        if (!trackingNo) {
            return res.status(400).json({
                message: "trackingNo is required"
            });
        }

        const data = await getTracking(trackingNo);

        return res.status(200).json(data);

    } catch (err) {

        console.log(err);

        return res.status(500).json(err);

    }

};

export const fetchServiceability = async (req, res) => {

    try {

        const data = await checkServiceability(req.body);

        return res.status(200).json(data);

    } catch (err) {

        console.log(err);

        return res.status(500).json(err);

    }

};

export const cancelAwbs = async (req, res) => {

    try {

        const { awbs } = req.body;

        if (!awbs || !Array.isArray(awbs) || awbs.length === 0) {
            return res.status(400).json({
                success: false,
                message: "awbs array is required"
            });
        }

        const data = await cancelShipment(awbs);

        return res.status(200).json(data);

    } catch (err) {

        console.log(err);

        return res.status(500).json(err);

    }

};

export const ndrRtoRequest = async (req, res) => {

    try {

        const {
            awb,
            requestType,
            comments,
            preferredDate
        } = req.body;

        if (!awb || !requestType || !comments) {
            return res.status(400).json({
                success: false,
                message: "awb, requestType and comments are required"
            });
        }

        const data = await markNdrRto({
            awb,
            requestType,
            comments,
            preferredDate: preferredDate || ""
        });

        return res.status(200).json(data);

    } catch (err) {

        console.log(err);

        return res.status(500).json(err);

    }

};

export const fetchWeightReconciliation = async (req, res) => {

    try {

        const { orderId } = req.body;

        if (!orderId) {
            return res.status(400).json({
                success: false,
                message: "orderId is required"
            });
        }

        const data = await getWeightReconciliation(orderId);

        return res.status(200).json(data);

    } catch (err) {

        console.log(err);

        return res.status(500).json(err);

    }

};

export const changeBuyerDetails = async (req, res) => {

    try {

        console.log("\n==============================");
        console.log("CHANGE BUYER DETAILS API");
        console.log("==============================");

        console.log("Request Body:");
        console.log(JSON.stringify(req.body, null, 2));

        const {
            airwaybillno,
            buyer_name,
            buyer_last_name,
            buyer_contact
        } = req.body;

        if (
            !airwaybillno ||
            !buyer_name ||
            !buyer_last_name ||
            !buyer_contact
        ) {
            console.log("Validation Failed");

            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        console.log("\nValidated Payload:");
        console.log({
            airwaybillno,
            buyer_name,
            buyer_last_name,
            buyer_contact
        });

        const data = await updateBuyerInfo({
            airwaybillno,
            buyer_name,
            buyer_last_name,
            buyer_contact
        });

        console.log("\nFinal Response:");
        console.log(JSON.stringify(data, null, 2));

        console.log("==============================\n");

        return res.status(200).json(data);

    } catch (err) {

        console.log("\n==============================");
        console.log("CONTROLLER ERROR");
        console.log("==============================");

        console.log(JSON.stringify(err, null, 2));

        console.log("==============================\n");

        return res.status(500).json(err);
    }
};