import FoodImage from "../common/FoodImage";
export default function GrocerCard({grocerData, onSelect}){

    return(
        <>
        <button className="cursor-pointer text-left" onClick={onSelect}>
        <FoodImage className="w-40 aspect-[660/747]" imageId={grocerData?.imageId} name={grocerData?.action?.text} />
        <div className="font-semibold">{grocerData?.action?.text}</div>
        </button>
        </>
    )
}