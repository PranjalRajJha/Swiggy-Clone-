import GroceriesOptions from "./GroceriesOptions"
export default function GrocerCard({grocerData}){

    return(
        <>
        <a href={grocerData?.action.link}>
        <img className="w-40 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/" + grocerData?.imageId}></img>
        <div className="font-semibold">{grocerData?.action?.text}</div>
        </a>
        </>
    )
}