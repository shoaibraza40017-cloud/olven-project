import { Link } from "react-router-dom";

export default function ProductCard(props) {
  return (
    <Link to={`/product/${props._id}`}>
      <div className="cursor-pointer">
        <img
          src={props.image?.[0]}
          className="w-full h-[300px] object-cover"
        />
        <h3 className="mt-2 font-semibold">{props.name}</h3>
        <p className="text-sm text-gray-500">{props.topwearCategory}</p>

        <div className="flex gap-2 mt-1">
          <span className="font-bold">₹{props.price}</span>
          <span className="line-through text-gray-400">
            ₹{props.oldPrice}
          </span>
          <span className="text-green-600">
            {props.discount}% OFF
          </span>
        </div>
      </div>
    </Link>
  );
}