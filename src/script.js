import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./components/Home";
import Restaurants from "./components/Restaurant";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RestaurantMenu from "./components/RestaurantMenu";
import SearchFood from "./components/SearchFood";
import RestHeader from "./components/RestHeader";
import SecondaryHome from "./components/SecondaryHome";
import { store } from "../stored/stores";
import { Provider } from "react-redux";
import Checkout from "./components/Checkout";

function App(){

    return(
        <>
        <Provider store={store}>
        <BrowserRouter>
        <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route element={<SecondaryHome></SecondaryHome>}>
        <Route path="/Restaurants" element={<Restaurants></Restaurants>}></Route>
        <Route path="/city/:city/:id" element={<RestaurantMenu></RestaurantMenu>}></Route>
        <Route path="/city/delhi/:id/search" element={<SearchFood></SearchFood>}></Route>
        </Route>
        <Route path="/Checkout" element={<Checkout></Checkout>}></Route>
        </Routes>
        </BrowserRouter>
        </Provider>
        </>
    )
}

const reactRoot = ReactDOM.createRoot(document.getElementById("root"));
reactRoot.render(<App />);