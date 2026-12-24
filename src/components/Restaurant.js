import { useEffect, useState } from "react";
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";
import { getRestaurants } from "../Utils/api";

export default function Restaurants() {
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
            restData.map((restInfo)=><RestCard key={restInfo.info.id} restInfo={restInfo}></RestCard>)
        }
    </div>);
}