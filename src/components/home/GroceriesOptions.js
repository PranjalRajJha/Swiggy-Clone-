import { useState } from "react";
import { NotBuiltPopup } from "../popups/ClonePopups";
import { GrocerGridCard } from "../../Utils/Grocery";
import GrocerCard from "./GrocerCard";
export default function GroceriesOptions(){
    const [showPopup, setShowPopup] = useState(false);

    return(
        <>
        <div className="mt-30">
        <div className="font-bold text-xl container mx-auto">Shop Groceries On Instamart.</div>
        <div className="w-[80%] container mx-auto flex flex-wrap gap-5 mt-3">
            {
                GrocerGridCard.map(
                    (grocerData)=><GrocerCard key={grocerData.id} grocerData={grocerData} onSelect={() => setShowPopup(true)}></GrocerCard>
                )
            }
        </div>
        </div>
        {showPopup && <NotBuiltPopup name="Instamart" onClose={() => setShowPopup(false)} />}
        </>
    )
}