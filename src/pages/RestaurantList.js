// Page: /Restaurants  (all restaurant cards)
import { useEffect, useState } from "react";
import RestaurantCard from "../components/restaurant/RestaurantCard";
import Shimmer from "../components/common/Shimmer";
import { getRestaurants } from "../Utils/api";

export default function RestaurantList() {
    const [restData, setRestData] = useState([]);

    useEffect(() => {
        async function fetchData() {
            try {
                setRestData(await getRestaurants());
            } catch (err) {
                console.error(err);
            }
        }

        fetchData();
    }, []);
    if(restData.length===0){
        return (<Shimmer></Shimmer>)
    }

    // console.log(restData);

    return(<div className="flex  container mx-auto flex-wrap gap-5 mt-20 w-[80%] rounded-xl">
        {
            restData.map((restInfo)=><RestaurantCard key={restInfo.info.id} restInfo={restInfo}></RestaurantCard>)
        }
    </div>);
}