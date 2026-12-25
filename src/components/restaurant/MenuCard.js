// One section of a menu (e.g. "Recommended") with its list of dishes. Used in RestaurantMenu.js.
import DishItem from "./DishItem";
import { useState } from "react";

export default function MenuCard({ menuItems , foodSelected}) {

    const [isOpen, setIsOpen] = useState(true);

    if (foodSelected === "veg"){
        return(
            <>
            <div className="space-y-6">
                            {menuItems?.itemCards?.filter((food)=> "isVeg" in food?.card?.info).map((item) => (
                                <DishItem
                                    key={item?.card?.info?.id}
                                    restData={item?.card?.info}
                                />
                            ))}
                        </div>
            </>
        )
    }
    if (foodSelected === "nonveg"){
        return(
            <>
            <div className="space-y-6">
                            {menuItems?.itemCards?.filter((food)=> !("isVeg" in food?.card?.info)).map((item) => (
                                <DishItem
                                    key={item?.card?.info?.id}
                                    restData={item?.card?.info}
                                />
                            ))}
                        </div>
            </>
        )
    }
    console.log(menuItems?.itemCards?.[0]?.card?.info);

    return (
        <>
        
        <div className="bg-white rounded-xl shadow-sm mb-8 p-5">

            {/* Header */}
            <div
                className="flex justify-between items-center cursor-pointer border-b pb-3"
                onClick={() => setIsOpen(!isOpen)}
            >
                <h2 className="text-2xl font-bold">
                    {menuItems?.title}
                </h2>

                <button className="w-10 h-10 flex items-center justify-center text-xl">
                    {isOpen ? "▲" : "▼"}
                </button>
            </div>

            {/* Content */}
            {isOpen && (
                <div className="mt-5">

                    {menuItems?.categories ? (

                        <div className="space-y-5">
                            {menuItems.categories.map(category =>
                                category.itemCards?.map(item => (
                                    <DishItem
                                        key={item.card.info.id}
                                        restData={item.card.info}
                                    />
                                ))
                            )}
                        </div>

                    ) : (

                        <div className="space-y-6">
                            {menuItems?.itemCards?.map((item) => (
                                <DishItem
                                    key={item?.card?.info?.id}
                                    restData={item?.card?.info}
                                    foodSelected={foodSelected}
                                />
                            ))}
                        </div>

                    )}

                </div>
            )}

        </div>
        </>
    );
}