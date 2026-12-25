import { imageGridCards } from "../../Utils/FoodData";
import FoodCard from "./FoodCard";

export default function FoodOptions(){

    return(
        <>
        <div className="mt-30">
        <div className="text-xl font-bold container mx-auto">Order Our Best Food Options</div>
        <div className="w-[80%] container mx-auto flex flex-wrap">{
            imageGridCards.map((foodData)=><FoodCard key={foodData.id} foodData={foodData}></FoodCard>)
            }</div>
        </div>
        </>
    );
}