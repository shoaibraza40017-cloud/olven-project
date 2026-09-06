import { useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";
import { UserContext } from "../context/UserContext";

const colors = ["Black", "White", "Beige", "Pink", "Brown", "Other"];
const sizes = ["S", "M", "L", "XL", "XXL"];

export default function Customize() {
  const { products, backendUrl } = useContext(ShopContext);
  const { user } = useContext(UserContext);
  const [product, setProduct] = useState(null);
  const [customProductName, setCustomProductName] = useState("");
  const [color, setColor] = useState("Black");
  const [size, setSize] = useState("M");
  const [placement, setPlacement] = useState("Front");
  const [designText, setDesignText] = useState("");
  const [designImages, setDesignImages] = useState([]);
  const [customColor, setCustomColor] = useState("");
  const [address, setAddress] = useState({ address: "", city: "", state: "", pincode: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("ONLINE");
  const [pincodeError, setPincodeError] = useState("");

  useEffect(() => {
    const baseProduct = products.find((item) => item.accessories === "Clothing") || products[0];
    setProduct(baseProduct || null);
  }, [products]);

  const total = useMemo(() => Number(product?.price || 0) + 200, [product]);

  const updateAddress = (event) => {
    setAddress((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const startPayment = async () => {
    if (!localStorage.getItem("token")) return toast.error("Please login first");
    if (!product || !size || (color === "Other" && !customColor.trim()) || !address.address || !address.city || !address.pincode || !address.phone) {
      return toast.error("Please complete product and delivery details");
    }
    if (!/^\d{6}$/.test(address.pincode)) {
      setPincodeError("Enter a valid 6-digit pincode");
      return toast.error("Please enter a valid 6-digit pincode");
    }
    setPincodeError("");
    try {
      setLoading(true);
      if (paymentMethod === "COD") {
        const formData = new FormData();
        formData.append("productId", product._id);
        formData.append("customProductName", customProductName);
        formData.append("color", color === "Other" ? customColor.trim() : color);
        formData.append("size", size);
        formData.append("placement", placement);
        formData.append("designText", designText);
        formData.append("address", JSON.stringify(address));
        designImages.forEach((image) => formData.append("designImages", image));
        const codResponse = await axios.post(`${backendUrl}/api/custom-orders/cod`, formData, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (codResponse.data.success) { toast.success(codResponse.data.message); navigate("/orders"); }
        else toast.error(codResponse.data.message);
        setLoading(false);
        return;
      }
      const paymentResponse = await axios.post(`${backendUrl}/api/custom-orders/payment`, { productId: product._id }, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const razorpayOrder = paymentResponse.data.order;
      const razorpay = new window.Razorpay({
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "DudeDice",
        description: "Customized T-Shirt",
        order_id: razorpayOrder.id,
        prefill: { name: user?.firstName || user?.name || "", email: user?.email || "" },
        theme: { color: "#000000" },
        handler: async (response) => {
          const formData = new FormData();
          formData.append("razorpay_order_id", response.razorpay_order_id);
          formData.append("razorpay_payment_id", response.razorpay_payment_id);
          formData.append("razorpay_signature", response.razorpay_signature);
          formData.append("productName", product.name);
          formData.append("productId", product._id);
          formData.append("customProductName", customProductName);
          formData.append("color", color === "Other" ? customColor.trim() : color);
          formData.append("size", size);
          formData.append("placement", placement);
          formData.append("designText", designText);
          formData.append("address", JSON.stringify(address));
          designImages.forEach((image) => formData.append("designImages", image));
          const verification = await axios.post(`${backendUrl}/api/custom-orders/verify`, formData, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
          });
          if (verification.data.success) { toast.success("Customized order placed successfully"); navigate("/orders"); }
          else toast.error(verification.data.message);
          setLoading(false);
        },
      });
      razorpay.on("payment.failed", () => { setLoading(false); toast.error("Payment failed"); });
      razorpay.open();
    } catch (error) {
      setLoading(false);
      toast.error(error.response?.data?.message || "Unable to start payment");
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-28 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Dudedice Customize</p>
          <h1 className="mt-3 text-3xl font-black">Make it yours.</h1>
          <div className="mt-8 flex min-h-[360px] items-center justify-center rounded-2xl bg-gray-100 p-8">
            {designImages.length ? <div className="grid w-full grid-cols-2 gap-3">{designImages.map((image) => <img key={image.name + image.lastModified} src={URL.createObjectURL(image)} alt="Selected design" className="max-h-[330px] w-full rounded-lg object-contain" />)}</div> : <p className="text-center text-gray-500">Upload your design to preview it here.</p>}
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs text-gray-500">
            <span>Premium cotton</span><span>Made to order</span><span>Online payment</span>
          </div>
        </section>
        <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">Customize your tee</h2>
          <label className="mt-6 block text-sm font-semibold">Name your T-shirt</label>
          <input value={customProductName} onChange={(event) => setCustomProductName(event.target.value)} placeholder="Example: My Signature Tee" className="mt-2 w-full rounded-lg border p-3 text-sm" />
          <label className="mt-6 block text-sm font-semibold">Choose color</label>
          <div className="mt-3 flex flex-wrap gap-2">{colors.map((itemColor) => <button key={itemColor} onClick={() => setColor(itemColor)} className={`rounded-full border px-4 py-2 text-sm ${color === itemColor ? "border-black bg-black text-white" : "border-gray-200"}`}>{itemColor}</button>)}</div>
          {color === "Other" && <input value={customColor} onChange={(event) => setCustomColor(event.target.value)} placeholder="Type your color" className="mt-3 w-full rounded-lg border p-3 text-sm" />}
          <label className="mt-6 block text-sm font-semibold">Choose size</label>
          <div className="mt-3 flex flex-wrap gap-2">{sizes.map((itemSize) => <button key={itemSize} onClick={() => setSize(itemSize)} className={`rounded-lg border px-4 py-2 text-sm ${size === itemSize ? "border-black bg-black text-white" : "border-gray-200"}`}>{itemSize}</button>)}</div>
          <label className="mt-6 block text-sm font-semibold">Design placement</label>
          <select value={placement} onChange={(event) => setPlacement(event.target.value)} className="mt-2 w-full rounded-lg border p-3"><option>Front</option><option>Back</option><option>Left Chest</option><option>Right Chest</option></select>
          <label className="mt-6 block text-sm font-semibold">Add your design</label>
          <input type="file" accept="image/*" onChange={(event) => { const selected = event.target.files?.[0]; if (!selected) return; if (designImages.length >= 5) { toast.error("You can upload maximum 5 images"); event.target.value = ""; return; } setDesignImages((current) => [...current, selected]); event.target.value = ""; }} className="mt-2 w-full rounded-lg border p-3 text-sm" />
          <p className="mt-2 text-xs text-gray-500">Upload one image at a time. {designImages.length}/5 uploaded.</p>
          <input value={designText} onChange={(event) => setDesignText(event.target.value)} placeholder="Add custom text (optional)" className="mt-3 w-full rounded-lg border p-3 text-sm" />
          <label className="mt-6 block text-sm font-semibold">Delivery address</label>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">{[["address", "Address"], ["city", "City"], ["state", "State"], ["pincode", "Pincode"], ["phone", "Phone"]].map(([name, placeholder]) => <div key={name}><input name={name} value={address[name]} maxLength={name === "pincode" ? 6 : undefined} inputMode={name === "pincode" || name === "phone" ? "numeric" : undefined} onChange={(event) => { updateAddress(event); if (name === "pincode") setPincodeError(event.target.value && !/^\d{6}$/.test(event.target.value) ? "Enter a valid 6-digit pincode" : ""); }} placeholder={placeholder} className={`w-full rounded-lg border p-3 text-sm ${name === "pincode" && pincodeError ? "border-red-500" : ""}`} />{name === "pincode" && pincodeError && <p className="mt-1 text-xs text-red-600">{pincodeError}</p>}</div>)}</div>
          <div className="mt-7 flex items-center justify-between border-t pt-5"><span className="text-gray-500">Total</span><strong className="text-2xl">₹{total}</strong></div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={() => setPaymentMethod("COD")} className={`rounded-xl border p-3 text-sm font-semibold ${paymentMethod === "COD" ? "border-black bg-black text-white" : "border-gray-200"}`}>Cash on Delivery</button>
            <button type="button" onClick={() => setPaymentMethod("ONLINE")} className={`rounded-xl border p-3 text-sm font-semibold ${paymentMethod === "ONLINE" ? "border-black bg-black text-white" : "border-gray-200"}`}>Online Payment</button>
          </div>
          <button onClick={startPayment} disabled={loading || !product} className="mt-5 w-full rounded-xl bg-black py-4 font-semibold text-white disabled:opacity-50">{loading ? "Processing order..." : paymentMethod === "COD" ? "Place COD order" : "Pay online and place order"}</button>
        </section>
      </div>
    </main>
  );
}
