//used to view restaurant card when a particular resturant is clicked. for ex if i click pizza hut then it will show the menu of pizza hut.

import { useParams } from "react-router-dom";
import { useEffect , useState } from "react";
import MenuCard from "./MenuCard";
import { Link } from "react-router-dom";

export default function RestaurantMenu(){
        let {city , id} = useParams();
        const [selected,setSelected] = useState(null);

        let [RestData,setRestData]= useState(null);
        useEffect(() => {
        async function fetchData() {
            const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
            const proxyServer = "https://cors-anywhere.herokuapp.com/";
           const response = await fetch(proxyServer+swiggyAPI);
           const data = await response.json();
           console.log(data);
           const groupedCard = data?.data?.cards?.find(
                (card) => card?.groupedCard
            );

            const tempData =
                groupedCard?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

            const filterData = tempData.filter(
                (item) => item?.card?.card?.title
            );

            setRestData(filterData);
           
        }
   
        fetchData();
       },[id])

       console.log(RestData?.[0]);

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
            <button className="mr-2 text-2xl px-4 py-2 rounded-2xl border">
                Best Seller
            </button>
        </div>


        <div className="width-[80%] container mx-auto">
            {
                    RestData?.map((menuItems) => (
        <MenuCard
            key={menuItems?.card?.card?.title}
            menuItems={menuItems?.card?.card}
            foodSelected={selected}
        />
        ))
            }
        </div>
    </>
    )
}