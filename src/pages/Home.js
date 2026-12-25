// Page: /  (landing page)
import Header from "../components/layout/Header";
import FoodOptions from "../components/home/FoodOptions";
import GroceriesOptions from "../components/home/GroceriesOptions";
import DineOptions from "../components/home/DineOptions";
import Footer from "../components/layout/Footer";

export default function Home(){

    return(
               <>
               <Header></Header>
               <FoodOptions></FoodOptions>
               <GroceriesOptions></GroceriesOptions>
               <DineOptions></DineOptions>
               <Footer></Footer>
               </>
    )
}