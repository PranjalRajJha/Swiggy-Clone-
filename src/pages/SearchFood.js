// Page: /city/delhi/:id/search  (search dishes in one restaurant)
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import DishItem from "../components/restaurant/DishItem";
import { getMenu } from "../Utils/api";

export default function SearchFood() {

    const { id } = useParams();

    const [food, setFood] = useState("");
    const [RestData, setRestData] = useState([]);

    useEffect(() => {

        async function fetchData() {

            try {

                const filterData = await getMenu(id);

                // Flatten all dishes into one array
                const allFoodItems = [];


                filterData.forEach((section) => {
                    section?.card?.card?.itemCards?.forEach((item) => {
                        allFoodItems.push(item?.card?.info);
                    });
                });

                setRestData(allFoodItems);

                console.log(filterData);

            } catch (err) {
                console.error(err);
            }
        }

        fetchData();

    }, [id]);
    
                const filteredFood = RestData.filter((item) =>
                item?.name?.toLowerCase().includes(food.toLowerCase())
                );
                console.log(filteredFood);

return (
    <>
        <div className="w-[80%] mx-auto mt-20">

            <input
                className="w-full pl-10 py-4 text-2xl bg-gray-200 rounded-2xl border"
                placeholder="🔍 Search here"
                onChange={(e) => setFood(e.target.value)}
            />

        </div>

        <div className="w-[80%] mx-auto mt-10">

            {
                food === "" ? (

                    <h2 className="text-center text-2xl text-gray-500">
                        Search for your favourite dish 🍕
                    </h2>

                ) : filteredFood.length === 0 ? (

                    <h2 className="text-center text-2xl text-gray-500">
                        No dishes found 😔
                    </h2>

                ) : (

                  filteredFood.map((item, index) => (
                <DishItem key={`${item.id}-${index}`} restData={item} />))
                )
            }

        </div>
    </>
);
}