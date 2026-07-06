//div 1 made for swiggylogo and navbar stuffs
//div 2 made for swiggy side images searchbtn cityselection and slogantext
//div 3 are basically img used by swiggy in form of clickable cards

import { Link } from "react-router-dom";

export default function Header() {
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
                        <a href="https://www.swiggy.com/corporate/" target="_blank">
                            Swiggy Corporate
                        </a>

                        <a href="https://partner.swiggy.com/food/login">
                            Partner With Us
                        </a>

                        <a
                            className="border-white border-2 rounded-xl py-3 px-5 hover:bg-white hover:text-[#FF5200] transition"
                            href=""
                        >
                            Get The App
                        </a>

                        <a
                            className="bg-black text-white rounded-xl py-3 px-5 hover:bg-neutral-800 transition"
                            href=""
                        >
                            Sign in
                        </a>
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
                        <input
                            className="w-full lg:w-[40%] bg-white text-lg lg:text-xl p-5 rounded-2xl shadow-md"
                            placeholder="Delhi India"
                        />
                        
                        <input
                            className="w-full lg:w-[55%] bg-white text-lg lg:text-xl p-5 rounded-2xl shadow-md"
                            placeholder="Search for Food, Restaurants and More"
                        />
                    </div>
                </div>

                {/* Cards */}
                <div className="container mx-auto flex flex-wrap justify-center gap-6  pt-4 pb-8">
                    <Link to="/Restaurants">
                        <img
                            className="w-75 md:w-[340px] hover:scale-105 transition duration-300"
                            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"
                        />
                    </Link>

                    <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
                        <img
                            className="w-75 md:w-[340px] hover:scale-105 transition duration-300"
                            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"
                        />
                    </a>

                    <a href="https://www.swiggy.com/dineout">
                        <img
                            className="w-75 md:w-[340px] hover:scale-105 transition duration-300"
                            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"
                        />
                    </a>
                </div>

            </header>
        </>
    );
}