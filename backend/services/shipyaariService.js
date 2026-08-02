import axios from "axios";
import { shipyaariConfig } from "../config/shipyaari.js";
import fs from "fs";
import path from "path";
import { v2 as cloudinary } from "cloudinary";


export const generateToken = async () => {
    try {

        const response = await axios.post(
            `${shipyaariConfig.baseURL}/seller/signIn`,
            {
                email: shipyaariConfig.email,
                password: shipyaariConfig.password,
            },
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        return response.data;

    } catch (error) {

        throw error.response?.data || error.message;

    }
};

export const getAwbFromJobId = async (jobId) => {

    // Login
    const login = await axios.post(
        `${process.env.SHIPYAARI_BASE_URL}/seller/signIn`,
        {
            email: process.env.SHIPYAARI_EMAIL,
            password: process.env.SHIPYAARI_PASSWORD,
        }
    );

    const token = login.data.data[0].token;

    // AWB API
    const response = await axios.get(
        `${process.env.SHIPYAARI_BASE_URL}/order/delhiveryB2B/jobId/${jobId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        }
    );

    return response.data;
};

export const placeSingleOrder = async (orderData) => {

    console.log("Inside placeSingleOrder");

    try {

        console.log("Logging in...");

        const login = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/seller/signIn`,
            {
                email: process.env.SHIPYAARI_EMAIL,
                password: process.env.SHIPYAARI_PASSWORD,
            }
        );

        console.log("Login Success");

        const token = login.data.data[0].token;

        console.log(token);

        console.log("Calling Place Order API");

console.log("========== ORDER DATA ==========");
console.log(JSON.stringify(orderData, null, 2));
console.log("================================");

const response = await axios.post(
    `${process.env.SHIPYAARI_BASE_URL}/order/placeOrderApiV3`,
    orderData,
    {
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
    }
);

        console.log(response.data);

        return response.data;

    } catch (err) {

        console.log("Shipyaari Error");

        console.log(err.response?.data);

        throw err.response?.data || err;
    }

};

export const placeDraftOrder = async (orderData) => {
  try {
    // Login
    const login = await axios.post(
      `${process.env.SHIPYAARI_BASE_URL}/seller/signIn`,
      {
        email: process.env.SHIPYAARI_EMAIL,
        password: process.env.SHIPYAARI_PASSWORD,
      }
    );

    const token = login.data.data[0].token;

    const response = await axios.post(
      `${process.env.SHIPYAARI_BASE_URL}/order/placeDraftOrderApi`,
      orderData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (err) {
    throw err.response?.data || err;
  }
};

export const generateInvoice = async (awbs) => {
    let filePath = "";

    try {
        // Login
        const login = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/seller/signIn`,
            {
                email: process.env.SHIPYAARI_EMAIL,
                password: process.env.SHIPYAARI_PASSWORD,
            }
        );

        const token = login.data.data[0].token;

        // Invoice PDF
        const response = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/labels/fetchTaxInvoices`,
            {
                awbs,
                source: "API"
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                responseType: "arraybuffer"
            }
        );

        const invoiceDir = "./tmp/invoices";

        if (!fs.existsSync(invoiceDir)) {
            fs.mkdirSync(invoiceDir, { recursive: true });
        }

        const fileName = `invoice-${awbs[0]}.pdf`;

        filePath = path.join(invoiceDir, fileName);

        fs.writeFileSync(filePath, response.data);

        console.log("✅ Shipyaari Invoice Saved");

        // Upload Cloudinary
        const uploaded = await cloudinary.uploader.upload(filePath, {
            resource_type: "raw",
            folder: "shipyaari/invoices",
            public_id: `invoice-${awbs[0]}`,
            overwrite: true
        });

        // if (fs.existsSync(filePath)) {
        //     fs.unlinkSync(filePath);
        // }

        return {
            success: true,
            invoiceUrl: uploaded.secure_url,
            filePath,
            fileName,
            awb: awbs[0]
        };

    } catch (error) {

        if (filePath && fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        console.error(error.response?.data || error.message);

        throw error.response?.data || error;
    }
};

export const generateLabel = async (awbs) => {
    try {

        // Login
        const login = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/seller/signIn`,
            {
                email: process.env.SHIPYAARI_EMAIL,
                password: process.env.SHIPYAARI_PASSWORD,
            }
        );

        const token = login.data.data[0].token;

        // Generate Label
        const response = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/labels/fetchLabels`,
            {
                awbs,
                source: "API"
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                responseType: "arraybuffer"
            }
        );

        fs.writeFileSync("./label-test.pdf", response.data);

        console.log("✅ Label Saved");

        return response.data;

    } catch (error) {

        console.log("Generate Label Error");

        console.log(error.response?.data || error.message);

        throw error.response?.data || error;

    }
};

export const generateManifest = async (awbs) => {
    try {

        // Login
        const login = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/seller/signIn`,
            {
                email: process.env.SHIPYAARI_EMAIL,
                password: process.env.SHIPYAARI_PASSWORD,
            }
        );

        const token = login.data.data[0].token;

        // Generate Manifest
        const response = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/order/fetchManifest`,
            {
                awbs,
                source: "API"
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                responseType: "arraybuffer"
            }
        );

        // Save PDF
        fs.writeFileSync("./manifest-test.pdf", response.data);

        console.log("✅ Manifest Saved");

        return response.data;

    } catch (error) {

        console.log("Generate Manifest Error");

        console.log(error.response?.data || error.message);

        throw error.response?.data || error;

    }
};

export const getTracking = async (trackingNo) => {
    try {

        // Login
        const login = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/seller/signIn`,
            {
                email: process.env.SHIPYAARI_EMAIL,
                password: process.env.SHIPYAARI_PASSWORD,
            }
        );

        const token = login.data.data[0].token;

        // Tracking API
        const response = await axios.get(
            `${process.env.SHIPYAARI_BASE_URL}/tracking/getTracking`,
            {
                params: {
                    trackingNo,
                },
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            }
        );

        console.log("Tracking Response");
        console.log(response.data);

        return response.data;

    } catch (error) {

        console.log("Tracking Error");
        console.log(error.response?.data || error.message);

        throw error.response?.data || error;
    }
};

export const checkServiceability = async (payload) => {
    try {

        // Login
        const login = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/seller/signIn`,
            {
                email: process.env.SHIPYAARI_EMAIL,
                password: process.env.SHIPYAARI_PASSWORD,
            }
        );

        const token = login.data.data[0].token;

        // Check Serviceability
        const response = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/order/checkServiceabilityV2`,
            payload,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            }
        );

        console.log("Serviceability Response");
        console.log(response.data);

        return response.data;

    } catch (error) {

        console.log("Serviceability Error");
        console.log(error.response?.data || error.message);

        throw error.response?.data || error;
    }
};

export const cancelShipment = async (awbs) => {
    try {

        // Login
        const login = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/seller/signIn`,
            {
                email: process.env.SHIPYAARI_EMAIL,
                password: process.env.SHIPYAARI_PASSWORD,
            }
        );

        const token = login.data.data[0].token;

        // Cancel Shipment
        const response = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/order/cancelAWBs`,
            {
                awbs
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            }
        );

        console.log("Cancel Shipment Response");
        console.log(response.data);

        return response.data;

    } catch (error) {

        console.log("Cancel Shipment Error");
        console.log(error.response?.data || error.message);

        throw error.response?.data || error;
    }
};

export const markNdrRto = async (payload) => {
    try {

        // Login
        const login = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/seller/signIn`,
            {
                email: process.env.SHIPYAARI_EMAIL,
                password: process.env.SHIPYAARI_PASSWORD,
            }
        );

        const token = login.data.data[0].token;

        // NDR / RTO / Reattempt
        const response = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/order/ndr-rto-remarks`,
            payload,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            }
        );

        console.log("NDR / RTO Response");
        console.log(response.data);

        return response.data;

    } catch (error) {

        console.log("NDR / RTO Error");
        console.log(error.response?.data || error.message);

        throw error.response?.data || error;
    }
};

export const getWeightReconciliation = async (orderId) => {
    try {

        // Login
        const login = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/seller/signIn`,
            {
                email: process.env.SHIPYAARI_EMAIL,
                password: process.env.SHIPYAARI_PASSWORD,
            }
        );

        const token = login.data.data[0].token;

        // Weight Reconciliation
        const response = await axios.post(
            `https://tracking.shipyaari.com/api/v1/tracking/weight-discrepancy-recon`,
            {
                orderId
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            }
        );

        console.log("Weight Reconciliation Response");
        console.log(response.data);

        return response.data;

    } catch (error) {

        console.log("Weight Reconciliation Error");
        console.log(error.response?.data || error.message);

        throw error.response?.data || error;

    }
};

export const updateBuyerInfo = async (payload) => {
    try {

        console.log("\n==============================");
        console.log("SHIPYAARI UPDATE BUYER START");
        console.log("==============================");

        console.log("Base URL:", process.env.SHIPYAARI_BASE_URL);

        // Login
        console.log("\nLogging into Shipyaari...");

        const login = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/seller/signIn`,
            {
                email: process.env.SHIPYAARI_EMAIL,
                password: process.env.SHIPYAARI_PASSWORD,
            }
        );

        console.log("Login Success");

        const token = login.data.data[0].token;

        console.log("Token Length:", token.length);
        console.log("Token Preview:", token.substring(0, 50) + "...");

        console.log("\nPayload Sent To Shipyaari:");
        console.log(JSON.stringify(payload, null, 2));

        console.log("\nRequest URL:");
        console.log(`${process.env.SHIPYAARI_BASE_URL}/order/updateBuyerInfo`);

        const response = await axios.post(
            `${process.env.SHIPYAARI_BASE_URL}/order/updateBuyerInfo`,
            payload,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            }
        );

        console.log("\nShipyaari Response Status:", response.status);

        console.log("\nShipyaari Response:");
        console.log(JSON.stringify(response.data, null, 2));

        console.log("==============================\n");

        return response.data;

    } catch (error) {

        console.log("\n==============================");
        console.log("UPDATE BUYER ERROR");
        console.log("==============================");

        console.log("Status:", error.response?.status);

        console.log("Response:");
        console.log(JSON.stringify(error.response?.data, null, 2));

        console.log("Headers:");
        console.log(error.response?.headers);

        console.log("Message:");
        console.log(error.message);

        console.log("==============================\n");

        throw error.response?.data || error;
    }
};