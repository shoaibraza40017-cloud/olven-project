import { Link } from "react-router-dom";

export default function ProductCard({
  _id,
  name,
  price,
  oldPrice,
  image,
  category,
  topwearCategory
}) {
  return (
    <Link to={`/product/${_id}`}>
      <div className="group cursor-pointer">
        <div className="relative overflow-hidden">
          <img
            src={image?.[0]}
            className="w-full h-[420px] object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {image?.[1] && (
            <img
              src={image[1]}
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
          )}

          <span className="absolute top-3 left-3 bg-black text-white text-xs px-2 py-1">
            OVERSIZED FIT
          </span>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold">{name}</h3>
          <p className="text-sm text-gray-500">
            {topwearCategory || category}
          </p>

          <div className="flex gap-2 items-center mt-1">
            <span className="font-semibold">₹{price}</span>
            {oldPrice > 0 && (
              <span className="line-through text-gray-400">
                ₹{oldPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}