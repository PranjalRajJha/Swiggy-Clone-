//div 1 made for swiggylogo and navbar stuffs
//div 2 made for swiggy side images searchbtn cityselection and slogantext
//div 3 are basically img used by swiggy in form of clickable cards

import { useState } from "react";
import { Link } from "react-router-dom";
import CitySearch from "../home/CitySearch";
import SignIn from "../popups/SignIn";
import { RealSitePopup, NotBuiltPopup } from "../popups/ClonePopups";

export default function Header() {
    // Which popup is open: null, "signin", "corporate", "partner", "instamart" or "dineout"
    const [popup, setPopup] = useState(null);
    const closePopup = () => setPopup(null);

    function goToFooter() {
        document.getElementById("footer")?.scrollIntoView({ behavior: "smooth" });
    }

    return (
        <>
            <header className="bg-[#FF5200] font-serif">

                {/* Navbar */}
                <div className="container mx-auto flex flex-col lg:flex-row justify-between items-center py-10 lg:py-12 px-5 gap-5">
                    <img
                        src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/portal/static-assets/images/swiggy_logo_white.png"
                        alt="Swiggy"
                        className="h-14 lg:h-16 w-auto"
                    />

                    <div className="flex flex-wrap justify-center items-center gap-4 lg:gap-8 text-white font-bold">
                        <button className="cursor-pointer" onClick={() => setPopup("corporate")}>
                            Swiggy Corporate
                        </button>

                        <button className="cursor-pointer" onClick={() => setPopup("partner")}>
                            Partner With Us
                        </button>

                        <button
                            className="cursor-pointer border-white border-2 rounded-xl py-3 px-5 hover:bg-white hover:text-[#FF5200] transition"
                            onClick={goToFooter}
                        >
                            Get The App
                        </button>

                        <button
                            className="cursor-pointer bg-black text-white rounded-xl py-3 px-5 hover:bg-neutral-800 transition"
                            onClick={() => setPopup("signin")}
                        >
                            Sign in
                        </button>
                    </div>
                </div>

                {/* Hero Section */}
                <div className="relative pt-20 lg:pt-28 pb-20 lg:pb-24 min-h-[650px]">

                    <img
                        className="hidden lg:block h-[620px] w-[260px] absolute top-0 left-0 object-cover"
                        src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"
                    />

                    <img
                        className="hidden lg:block h-[620px] w-[260px] absolute top-0 right-0 object-cover"
                        src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"
                    />

                    <div className="text-white text-4xl lg:text-6xl font-bold leading-tight flex flex-col items-center text-center justify-center max-w-[90%] lg:max-w-[60%] mx-auto px-4">
                        Order Food And Groceries.
                        <br />
                        Discover Best Restaurants.
                        <br />
                        Swiggy it!
                    </div>

                    <div className="max-w-[90%] lg:max-w-[70%] mx-auto flex flex-col lg:flex-row gap-5 justify-center mt-14 lg:mt-16">
                        <CitySearch />
                        
                        <Link
                            to="/Restaurants"
                            className="w-full lg:w-[55%] bg-white text-gray-500 text-lg lg:text-xl p-5 rounded-2xl shadow-md"
                        >
                            Search for Food, Restaurants and More
                        </Link>
                    </div>
                </div>

                {/* Cards */}
                <div className="container mx-auto flex flex-wrap justify-center gap-6  pt-4 pb-8">
                    <Link to="/Restaurants">
                        <img
                            className="w-75 md:w-[340px] aspect-[1015/935] hover:scale-105 transition duration-300"
                            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"
                        />
                    </Link>

                    <button className="cursor-pointer" aria-label="Instamart" onClick={() => setPopup("instamart")}>
                        <img
                            className="w-75 md:w-[340px] aspect-[1015/935] hover:scale-105 transition duration-300"
                            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"
                        />
                    </button>

                    <button className="cursor-pointer" aria-label="Dineout" onClick={() => setPopup("dineout")}>
                        <img
                            className="w-75 md:w-[340px] aspect-[1015/935] hover:scale-105 transition duration-300"
                            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"
                        />
                    </button>
                </div>

            </header>

            {popup === "signin" && <SignIn onClose={closePopup} />}
            {popup === "corporate" && (
                <RealSitePopup name="Swiggy Corporate" link="https://www.swiggy.com/corporate/" onClose={closePopup} />
            )}
            {popup === "partner" && (
                <RealSitePopup name="Swiggy Partner" link="https://partner.swiggy.com/food/login" onClose={closePopup} />
            )}
            {popup === "instamart" && <NotBuiltPopup name="Instamart" onClose={closePopup} />}
            {popup === "dineout" && <NotBuiltPopup name="Dineout" onClose={closePopup} />}
        </>
    );
}