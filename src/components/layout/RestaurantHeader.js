// Top bar with the cart count, shown on the restaurant pages.
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function RestaurantHeader(){

        const items = useSelector(state => state.cartSlice.items);

console.log("HEADER:", items);

const cartCount = items.reduce(
    (total, item) => total + item.quantity,
    0
);
return (
    <div className="container sticky top-0 z-50 mx-auto mt-3 px-8 py-4 flex justify-between items-center bg-white rounded-2xl shadow-md border border-gray-200">

        {/* Logo */}
        <div className="text-3xl font-extrabold text-orange-500 tracking-wide">
            SWIGGY
        </div>

        {/* Checkout */}
        <Link to="/Checkout">
            <div className="flex items-center gap-4 bg-orange-50 hover:bg-orange-100 transition-all duration-200 px-5 py-3 rounded-xl border border-orange-200 shadow-sm hover:shadow-md">

                {/* Cart Count */}
                <div className="bg-orange-500 text-white font-bold w-10 h-10 rounded-full flex items-center justify-center text-lg">
                    {cartCount}
                </div>

                {/* Text */}
                <div className="flex flex-col">
                    <span className="font-semibold text-gray-800">
                        Cart Items
                    </span>
                    <span className="text-sm text-gray-500">
                        Go to Checkout →
                    </span>
                </div>

            </div>
        </Link>

    </div>
)
}