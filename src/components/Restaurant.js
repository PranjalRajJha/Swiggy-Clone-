import { useEffect, useState } from "react";
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";

export default function Restaurants() {
    const [restData, setRestData] = useState([]);

    useEffect(() => {
        async function fetchData() {
            const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.6139&lng=77.2090";
            const proxyServer = "https://cors-anywhere.herokuapp.com/";
            try {
                const response = await fetch(
                    proxyServer+swiggyAPI
                );

                const data = await response.json();
                setRestData(data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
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