import FoodImage from "../common/FoodImage";
import { Link } from "react-router-dom";
export default function FoodCard({foodData}){

    return(
        <>
        <Link to="/Restaurants">
        <FoodImage className="w-40 aspect-[660/708]" imageId={foodData?.imageId} name={foodData?.action?.text} showNameOnFallback />
        </Link>
        </>
    )
}