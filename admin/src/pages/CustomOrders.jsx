import { useEffect, useState } from "react";
import axios from "axios";
import { Loader2, PackageCheck } from "lucide-react";
import { backendUrl } from "../App";

export default function CustomOrders({ token }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewer, setViewer] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [delivery, setDelivery] = useState({});

  const updateDelivery = async (order) => {
    try {
      await axios.patch(`${backendUrl}/api/custom-orders/admin/delivery`, {
        orderId: order._id,
        awb: delivery[order._id]?.awb || order.shipyaari?.awb || "",
        shipmentId: delivery[order._id]?.shipmentId || order.shipyaari?.shipmentId || "",
        status: delivery[order._id]?.status || order.orderStatus,
      }, { headers: { token } });
      setOrders((current) => current.map((item) => item._id === order._id ? { ...item, orderStatus: delivery[order._id]?.status || item.orderStatus, shipyaari: { ...item.shipyaari, awb: delivery[order._id]?.awb || item.shipyaari?.awb, shipmentId: delivery[order._id]?.shipmentId || item.shipyaari?.shipmentId } } : item));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    axios.get(`${backendUrl}/api/custom-orders/admin/list`, { headers: { token } })
      .then(({ data }) => setOrders(data.orders || []))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="mb-8 flex items-center gap-3">
        <PackageCheck className="text-pink-600" />
        <div><h1 className="text-2xl font-bold">Customized Orders</h1><p className="text-sm text-gray-500">Paid custom T-shirt requests and design details.</p></div>
      </div>
      {loading ? <div className="flex justify-center py-24"><Loader2 className="animate-spin" /></div> : orders.length === 0 ? <div className="rounded-xl bg-white p-12 text-center text-gray-500">No customized orders yet.</div> : <div className="space-y-5">{orders.map((order) => <article key={order._id} className="rounded-xl bg-white p-5 shadow-sm"><div className="flex flex-col justify-between gap-3 border-b pb-4 sm:flex-row"><div><h2 className="font-bold">#{order._id.slice(-8)} · {order.productName}</h2><p className="text-sm text-gray-500">{order.customerName} · {order.customerEmail}</p></div><span className="h-fit rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">{order.orderStatus} · ₹{order.amount}</span></div><div className="mt-4 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4"><p><b>Color:</b> {order.color}</p><p><b>Size:</b> {order.size}</p><p><b>Placement:</b> {order.placement}</p><p><b>Payment ID:</b> {order.paymentId || "COD"}</p><p className="sm:col-span-2"><b>Text:</b> {order.designText || "None"}</p><p className="sm:col-span-2"><b>Address:</b> {order.address?.address}, {order.address?.city}, {order.address?.state} - {order.address?.pincode}, {order.address?.phone}</p></div><div className="mt-5 grid gap-2 sm:grid-cols-3"><input placeholder="Shipyaari AWB" value={delivery[order._id]?.awb ?? order.shipyaari?.awb ?? ""} onChange={(event) => setDelivery((current) => ({ ...current, [order._id]: { ...current[order._id], awb: event.target.value } }))} className="rounded-lg border p-2 text-sm" /><input placeholder="Shipment ID" value={delivery[order._id]?.shipmentId ?? order.shipyaari?.shipmentId ?? ""} onChange={(event) => setDelivery((current) => ({ ...current, [order._id]: { ...current[order._id], shipmentId: event.target.value } }))} className="rounded-lg border p-2 text-sm" /><select value={delivery[order._id]?.status ?? order.orderStatus} onChange={(event) => setDelivery((current) => ({ ...current, [order._id]: { ...current[order._id], status: event.target.value } }))} className="rounded-lg border p-2 text-sm"><option>PROCESSING</option><option>SHIPPED</option><option>DELIVERED</option><option>CANCELLED</option></select><button onClick={() => updateDelivery(order)} className="rounded-lg bg-black px-4 py-2 text-sm text-white sm:col-span-3">Save delivery details</button></div><div className="mt-5 flex flex-wrap gap-3">{(order.designImages || []).map((image, index) => <button key={image} onClick={() => { setViewer({ images: order.designImages, index }); setRotation(0); }} className="overflow-hidden rounded-lg border-2 border-transparent hover:border-pink-500"><img src={image} alt={`Customer design ${index + 1}`} className="h-20 w-20 object-cover" /></button>)}</div></article>)}</div>}

      {viewer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setViewer(null)}>
          <div className="max-h-[90vh] w-full max-w-3xl rounded-2xl bg-white p-4" onClick={(event) => event.stopPropagation()}>
            <div className="flex justify-end gap-2"><button onClick={() => setRotation((value) => value - 90)} className="rounded-lg border px-3 py-2 text-sm">Rotate left</button><button onClick={() => setRotation((value) => value + 90)} className="rounded-lg border px-3 py-2 text-sm">Rotate right</button><button onClick={() => setViewer(null)} className="rounded-lg bg-black px-3 py-2 text-sm text-white">Close</button></div>
            <div className="mt-4 flex h-[60vh] items-center justify-center overflow-hidden rounded-xl bg-gray-100"><img src={viewer.images[viewer.index]} alt="Customer design preview" style={{ transform: `rotate(${rotation}deg)` }} className="max-h-full max-w-full object-contain transition-transform" /></div>
            <div className="mt-4 flex gap-2 overflow-x-auto">{viewer.images.map((image, index) => <button key={image} onClick={() => { setViewer((current) => ({ ...current, index })); setRotation(0); }} className={`shrink-0 rounded border-2 ${index === viewer.index ? "border-pink-500" : "border-transparent"}`}><img src={image} alt="Design thumbnail" className="h-14 w-14 object-cover" /></button>)}</div>
          </div>
        </div>
      )}
    </div>
  );
}
