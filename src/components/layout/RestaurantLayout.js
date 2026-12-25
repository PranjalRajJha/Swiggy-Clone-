// Wrapper for the restaurant pages: shows RestaurantHeader on top and the current page below it.
import { Outlet } from "react-router-dom";
import RestaurantHeader from "./RestaurantHeader";


export default function RestaurantLayout(){

    return(
        <>
        <RestaurantHeader></RestaurantHeader>
        <Outlet></Outlet>
        </>
    )
}