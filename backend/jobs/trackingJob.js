import cron from "node-cron";
import Order from "../models/orderModel.js";
import customOrderModel from "../models/customOrderModel.js";
import { getTracking } from "../services/shipyaariService.js";

console.log("✅ Tracking Job Loaded");

cron.schedule("*/10 * * * *", async () => {
  console.log("Tracking Sync Started:", new Date());
//test
  try {
    const orders = await Order.find({
      "shipyaari.awb": {
        $exists: true,
        $ne: "",
      },
      "shipyaari.trackingStatus": {
        $ne: "Delivered",
      },
    });

    const customOrders = await customOrderModel.find({
      "shipyaari.awb": { $exists: true, $ne: "" },
      "shipyaari.trackingStatus": { $ne: "Delivered" },
    });

    console.log(`Orders Found: ${orders.length}, Custom Orders Found: ${customOrders.length}`);

    for (const order of orders) {
      try {
        const tracking = await getTracking(order.shipyaari.awb);

        if (
          !tracking.success ||
          !tracking.data?.length ||
          !tracking.data[0].trackingInfo?.length
        ) {
          console.log(`No tracking data for ${order.shipyaari.awb}`);
          continue;
        }

        const info = tracking.data[0].trackingInfo[0];

        order.shipyaari.trackingStatus = info.currentStatus || "";
        order.shipyaari.trackingData = info;
        order.shipyaari.lastSyncedAt = new Date();

        await order.save();

        console.log(
          `${order.shipyaari.awb} => ${info.currentStatus}`
        );
      } catch (err) {
        console.log(
          `Tracking Error (${order.shipyaari.awb}):`,
          err.message
        );
      }
    }

    for (const order of customOrders) {
      try {
        const tracking = await getTracking(order.shipyaari.awb);
        const info = tracking.data?.[0]?.trackingInfo?.[0];
        if (!tracking.success || !info) continue;
        order.shipyaari.trackingStatus = info.currentStatus || "";
        order.shipyaari.trackingData = info;
        order.shipyaari.lastSyncedAt = new Date();
        await order.save();
      } catch (error) {
        console.log(`Custom Tracking Error (${order.shipyaari.awb}):`, error.message);
      }
    }

    console.log("Tracking Sync Finished");
  } catch (err) {
    console.log("Cron Error:", err.message);
  }
});

console.log("✅ Tracking Cron Scheduled Successfully");