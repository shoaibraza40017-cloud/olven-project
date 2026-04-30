import { assets } from "../assets/assets";


const CategoriesSection = () => {

  return (
   <div>
   <div className="scroll-container py-1 xl:py-2" >
  <div className="scroll-track">
    <p>🔥 Flat 60% Off on selected styles – Limited Time Offer!</p>
    <p>🚚 Free Shipping on all orders above ₹777.</p>
    <p>🆕 New Arrivals just dropped – Explore the latest collection now!</p>
    <p>🔁 Easy Returns within 7 days – No questions asked!</p>
    <p>💳 Cash on Delivery Available – Shop worry-free!</p>
    {/* Repeat once more for seamless loop */}
    <p>🔥 Flat 60% Off on selected styles – Limited Time Offer!</p>
    <p>🚚 Free Shipping on all orders above ₹999.</p>
    <p>🆕 New Arrivals just dropped – Explore the latest collection now!</p>
    <p>🔁 Easy Returns within 7 days – No questions asked!</p>
    <p>💳 Cash on Delivery Available – Shop worry-free!</p>
  </div>
</div>


   </div>
  );
};

export default CategoriesSection;
