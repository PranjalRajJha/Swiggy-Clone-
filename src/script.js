// Starting point of the app: all page routes are defined here.
import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import Home from "./pages/Home";
import RestaurantList from "./pages/RestaurantList";
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import RestaurantMenu from "./pages/RestaurantMenu";
import SearchFood from "./pages/SearchFood";
import RestaurantLayout from "./components/layout/RestaurantLayout";
import { store } from "./store/store";
import { Provider } from "react-redux";
import Checkout from "./pages/Checkout";

// Opens a new page from the top. Back/forward keeps the browser's own position.
function ScrollToTop(){
    const { pathname } = useLocation();
    const navigationType = useNavigationType();

    useEffect(() => {
        if (navigationType !== "POP") window.scrollTo(0, 0);
    }, [pathname, navigationType]);

    return null;
}

function App(){

    return(
        <>
        <Provider store={store}>
        <BrowserRouter>
        <ScrollToTop></ScrollToTop>
        <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route element={<RestaurantLayout></RestaurantLayout>}>
        <Route path="/Restaurants" element={<RestaurantList></RestaurantList>}></Route>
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