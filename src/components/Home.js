import Header from "./Header";
import FoodOptions from "./FoodOptions";
import GroceriesOptions from "./GroceriesOptions";
import DineOptions from "./DineOptions";
import Footer from "./Footer";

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