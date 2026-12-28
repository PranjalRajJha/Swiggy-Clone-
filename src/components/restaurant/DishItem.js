// One dish row: name, price, rating, photo and ADD button. Used in MenuCard.js and SearchFood.js.

import FoodImage from "../common/FoodImage";
import { useState } from "react";
import { addItems , incrementItems , decrementItems } from '../../store/cartSlice';
import { useDispatch , useSelector} from "react-redux";
import { formatPrice } from "../../Utils/formatPrice";

export default function DishItem({ restData }) {
    const price =
    restData?.defaultPrice ??
    restData?.price ??
    restData?.finalPrice;

    const dispatch = useDispatch();
    const cartItem = useSelector(state =>
    state.cartSlice.items.find(item => item.id === restData?.id)
);

const Count = cartItem?.quantity || 0;

    function HandleClick(){
        // setCount(1)
        console.log("ADD clicked", restData);
        dispatch(addItems(restData));
    }
    function HandleIncrement(){
        // setCount(Count+1)
        dispatch(incrementItems(restData));
    }
        function HandleDecrement(){
        // setCount(Count-1)
        dispatch(decrementItems(restData));
    }
    return (
        <div className="flex justify-between items-start py-6 border-b border-gray-400">

            {/* Left Section */}
            <div className="w-[68%] pr-6">

                <h3 className="text-xl font-semibold text-gray-900">
                    {restData?.name}
                </h3>

                <p className="font-semibold">
                    {price ? formatPrice(price) : "Price unavailable"}
                </p>

                {
                    restData?.ratings?.aggregatedRating?.rating ? (
                        <div className="flex items-center gap-2 mt-2">

                            <span className="bg-green-700 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold">
                                ★
                            </span>

                            <span className="font-semibold text-base">
                                {restData.ratings.aggregatedRating.rating}
                            </span>

                            <span className="text-gray-500 text-base">
                                ({restData.ratings.aggregatedRating.ratingCountV2})
                            </span>

                        </div>
                    ) : (
                        <div className="flex items-center gap-2 mt-2">

                            <span className="bg-green-700 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold">
                                ★
                            </span>

                            <span className="text-gray-500 text-sm">
                                New
                            </span>

                        </div>
                    )
                }

                {
                    restData?.description && (
                        <p className="text-gray-500 text-base mt-3 leading-6">
                            {restData.description}
                        </p>
                    )
                }

            </div>

{/* Right Section */}
<div className="w-[30%] flex justify-end">

    {restData && (
        <div className="relative">

            <FoodImage
                className="w-28 h-28 sm:w-44 sm:h-40 rounded-xl border border-gray-300 shadow-md"
                imageId={restData.imageId}
                name={restData.name}
            />

            {Count === 0 ? (
                <button
                    onClick={() => HandleClick()}
                    className="absolute left-1/2 -translate-x-1/2 -bottom-3
                               bg-white text-green-600 font-bold
                               px-7 py-2 rounded-xl shadow-lg text-base"
                >
                    ADD
                </button>
            ) : (
                <div
                    className="absolute left-1/2 -translate-x-1/2 -bottom-3
                               flex items-center justify-between
                               w-28 px-4 py-2 bg-white
                               rounded-xl shadow-lg"
                >
                    <button onClick={() => HandleDecrement()}>−</button>

                    <span className=" bg-white text-green-600 font-bold
                                text-base">{Count}</span>

                    <button onClick={() => HandleIncrement()}>+</button>
                </div>
            )}

        </div>
    )}

</div>
        </div>
    

    );
}