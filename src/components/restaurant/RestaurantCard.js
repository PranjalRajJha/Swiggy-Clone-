// One restaurant card on the /Restaurants page.
import FoodImage from "../common/FoodImage";
import { Link } from "react-router-dom";
export default function RestaurantCard({ restInfo }) {

    return (
        <Link to={"/city/delhi/"+ restInfo?.info.id}>
        <div className="w-72 rounded-2xl overflow-hidden cursor-pointer transition duration-300 hover:scale-95 hover:shadow-xl">

            <FoodImage
                className="w-full h-44 rounded-2xl"
                imageId={restInfo?.info?.cloudinaryImageId}
                name={restInfo?.info?.name}
            />

            <div className="mt-3 px-2">

                <h2 className="font-bold text-xl truncate">
                    {restInfo?.info?.name}
                </h2>

                <div className="flex items-center gap-3 mt-2">

                    <div className="flex items-center gap-1 font-semibold">
                        <span className="bg-green-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                            ★
                        </span>
                        <span>{restInfo?.info?.avgRating}</span>
                    </div>

                    <span className="font-semibold">
                        • {restInfo?.info?.sla?.slaString}
                    </span>

                </div>

                <p className="text-gray-500 mt-2 text-base truncate">
                    {restInfo?.info?.cuisines.join(", ")}
                </p>

            </div>
        </div>
        </Link>
    );
}