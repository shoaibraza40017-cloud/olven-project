import cron from "node-cron";
import orderModel from "../models/orderModel.js";
import customOrderModel from "../models/customOrderModel.js";
import { placeSingleOrder, placeDraftOrder } from "../services/shipyaariService.js";

console.log("✅ Pending Booking Cron Started");

cron.schedule("*/10 * * * *", async () => {

    console.log("\n======================================");
    console.log("Running Pending Booking Job...");
    console.log("======================================");

    try {

        const orders = await orderModel.find({
            shipyaariStatus: "PENDING_BOOKING",
        });

        console.log(`Orders Found: ${orders.length}`);

        if (!orders.length) return;

        for (const order of orders) {

            try {

                const response =
                    await placeSingleOrder(order.shipyaariPayload);

                if (
                    !response ||
                    !response.success ||
                    !response.data?.length
                ) {

                    console.log(`${order._id} -> Invalid Shipyaari Response`);
                    continue;

                }

                const shipment = response.data[0];

                const awb =
                    shipment.awbs?.[0]?.tracking?.awb || "";

                const courierName =
                    shipment.awbs?.[0]?.charges?.partnerName || "";

                const courierService =
                    shipment.awbs?.[0]?.charges?.partnerServiceName || "";

                const trackingStatus =
                    shipment.awbs?.[0]?.tracking?.status?.[0]
                        ?.currentStatus || "BOOKED";

                const trackingRemark =
                    shipment.awbs?.[0]?.tracking?.status?.[0]
                        ?.description || "";

                order.shipyaariStatus = "BOOKED";

                order.shipyaari = {

                    ...order.shipyaari,

                    orderId: shipment.orderId,

                    shipmentId: shipment.shipyaariId,

                    awb,

                    courierName,

                    courierId: courierService,

                    trackingStatus,

                    trackingRemark,

                    pickupRequested: true,

                    pickupStatus: "Booked",

                    isSynced: true,

                    lastSyncedAt: new Date(),

                    response: shipment,

                };

                // Payload no longer required
                order.shipyaariPayload = {};

                await order.save();

                console.log(`✅ ${order._id} Booked Successfully`);

            } catch (err) {

                console.log(
                    `⏳ ${order._id} Still Pending`
                );

                console.log(
                    err?.message || err
                );

            }

        }

    } catch (err) {

        console.log("Pending Booking Cron Error");

        console.log(err);

    }

        const customOrders = await customOrderModel.find({ "shipyaari.status": "PENDING_BOOKING" });
        for (const order of customOrders) {
            try {
                let response;
                try {
                    response = await placeSingleOrder(order.shipyaariPayload);
                } catch (error) {
                    response = await placeDraftOrder(order.shipyaariPayload);
                }
                const shipment = response?.data?.[0];
                if (!shipment) continue;
                order.shipyaari = {
                    ...order.shipyaari.toObject(),
                      status: shipment.awbs?.[0]?.tracking?.status?.[0]?.currentStatus || "BOOKED",
                    orderId: shipment.orderId || "",
                    shipmentId: shipment.shipyaariId || "",
                    awb: shipment.awbs?.[0]?.tracking?.awb || "",
                    courierName: shipment.awbs?.[0]?.charges?.partnerName || "",
                    trackingStatus: shipment.awbs?.[0]?.tracking?.status?.[0]?.currentStatus || "BOOKED",
                    trackingData: shipment,
                    lastSyncedAt: new Date(),
                };
                order.shipyaariPayload = {};
                await order.save();
                console.log(`Custom order ${order._id} booked successfully`);
            } catch (error) {
                console.log(`Custom order ${order._id} still pending`, error?.message || error);
            }
        }

});