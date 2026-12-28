// Page: /city/:city/:id  (menu of one restaurant, e.g. Pizza Hut)

import { useParams } from "react-router-dom";
import { useEffect , useState } from "react";
import MenuCard from "../components/restaurant/MenuCard";
import { getMenu } from "../Utils/api";
import { Link } from "react-router-dom";

// Which dishes each filter button keeps.
const filters = {
    veg: {
        keep: (dish) => "isVeg" in dish,
        empty: "No veg dishes here 😔",
    },
    nonveg: {
        keep: (dish) => !("isVeg" in dish),
        empty: "No non-veg dishes here 😔",
    },
    // The saved data has no best seller label, so this means rated 4 or higher.
    bestseller: {
        keep: (dish) => Number(dish.ratings?.aggregatedRating?.rating) >= 4,
        empty: "No best sellers here yet 😔",
    },
};

export default function RestaurantMenu(){
        let {city , id} = useParams();
        const [selected,setSelected] = useState(null);

        let [RestData,setRestData]= useState(null);
        useEffect(() => {
        async function fetchData() {
            setRestData(await getMenu(id));
        }
   
        fetchData();
       },[id])

        const filter = filters[selected];
        let sections = RestData?.map((section) => section?.card?.card);

        if (filter) {
            sections = sections
                ?.map((section) => ({
                    ...section,
                    itemCards: section?.itemCards?.filter((item) => filter.keep(item.card.info)),
                }))
                .filter((section) => section.itemCards?.length > 0);
        }

    return(<>

        <div className="w-[80%] mx-auto mt-20">
            <Link to={`/city/delhi/${id}/search`}>
            <p className="mx-auto px-3 py-6 rounded-4xl text-left bg-gray-200 w-full text-2xl">Search For Dishes🔍...</p>
            </Link>
        </div>
        <div className="w-[80%] mx-auto mt-20">
            <button className={`mr-2 text-2xl px-4 py-2 rounded-2xl border ${selected === "veg" ? "bg-green-600" : "bg-gray-100"}`} onClick={()=>setSelected(selected==='veg'? null:'veg')}>
                Veg
            </button>
            <button className={`mr-2 text-2xl px-4 py-2 rounded-2xl border ${selected === "nonveg" ? "bg-red-600" : "bg-gray-100"}`} onClick={()=>setSelected(selected==='nonveg'? null:'nonveg')}>
                Non Veg
            </button>
            <button className={`mr-2 text-2xl px-4 py-2 rounded-2xl border ${selected === "bestseller" ? "bg-orange-400" : "bg-gray-100"}`} onClick={()=>setSelected(selected==='bestseller'? null:'bestseller')}>
                Best Seller
            </button>
        </div>


        <div className="width-[80%] container mx-auto">
            {
                    sections?.map((section) => (
        <MenuCard
            key={section?.title}
            menuItems={section}
        />
        ))
            }
            {filter && sections?.length === 0 && (
                <h2 className="text-center text-2xl text-gray-500 mt-10">
                    {filter.empty}
                </h2>
            )}
        </div>
    </>
    )
}