import { useState } from "react";
import { NotBuiltPopup } from "../popups/ClonePopups";
import { dineoutRestaurants } from "../../Utils/DineData";
import DineCard from "./DineCard";
export default function DineOptions(){
    const [showPopup, setShowPopup] = useState(false);

    return(
        <>
        <div className="mt-30 w-[80%] mx-auto">
          <div className="font-semibold text-xl">Discover Best Restaurants On Dineout</div>
          <div className="flex flex-nowrap overflow-x-auto mt-5 gap-5">
            { dineoutRestaurants.map((restData)=><DineCard key={restData?.info.id} restData={restData} onSelect={() => setShowPopup(true)}></DineCard>)
            }
          </div>  
        </div>
        {showPopup && <NotBuiltPopup name="Dineout" onClose={() => setShowPopup(false)} />}
        </>
    )
}