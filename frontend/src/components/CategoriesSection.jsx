import {
  FaFire,
  FaTruck,
  FaTags,
  FaUndo,
  FaMoneyBillWave,
} from "react-icons/fa";

const CategoriesSection = () => {
  return (
    <section className="w-full bg-black overflow-hidden relative z-40">
      <div className="relative flex items-center h-10 md:h-12">
        <div className="marquee flex items-center gap-12 text-white text-xs md:text-sm font-medium whitespace-nowrap">
          
          <span className="flex items-center gap-2">
            <FaFire className="text-orange-400" />
            Flat 60% Off on selected styles – Limited Time Offer!
          </span>

          <span className="flex items-center gap-2">
            <FaTruck className="text-green-400" />
            Free Shipping on all orders above ₹777
          </span>

          <span className="flex items-center gap-2">
            <FaTags className="text-pink-400" />
            New Arrivals just dropped – Explore now
          </span>

          <span className="flex items-center gap-2">
            <FaUndo className="text-blue-400" />
            Easy Returns within 7 days
          </span>

          <span className="flex items-center gap-2">
            <FaMoneyBillWave className="text-yellow-400" />
            Cash on Delivery Available
          </span>

          {/* duplicate for smooth loop */}
          <span className="flex items-center gap-2">
            <FaFire className="text-orange-400" />
            Flat 60% Off on selected styles – Limited Time Offer!
          </span>

        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;