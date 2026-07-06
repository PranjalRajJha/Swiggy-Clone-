import FoodOptions from "./FoodOptions"
export default function FoodCard({foodData}){

    return(
        <>
        <a href={foodData?.action.link}>
        <img className="w-40 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/" + foodData?.imageId} />
        </a>
        </>
    )
}