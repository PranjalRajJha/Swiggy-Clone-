// Food artwork bundled with the app (Microsoft Fluent Emoji, MIT licence),
// so images keep working even if Swiggy's image server changes.
import biryani from "url:../assets/food/biryani.webp";
import boba from "url:../assets/food/boba.webp";
import bread from "url:../assets/food/bread.webp";
import burger from "url:../assets/food/burger.webp";
import cake from "url:../assets/food/cake.webp";
import cheese from "url:../assets/food/cheese.webp";
import chicken from "url:../assets/food/chicken.webp";
import chocolate from "url:../assets/food/chocolate.webp";
import coffee from "url:../assets/food/coffee.webp";
import cookie from "url:../assets/food/cookie.webp";
import croissant from "url:../assets/food/croissant.webp";
import cupcake from "url:../assets/food/cupcake.webp";
import curry from "url:../assets/food/curry.webp";
import donut from "url:../assets/food/donut.webp";
import egg from "url:../assets/food/egg.webp";
import falafel from "url:../assets/food/falafel.webp";
import flatbread from "url:../assets/food/flatbread.webp";
import fries from "url:../assets/food/fries.webp";
import fruits from "url:../assets/food/fruits.webp";
import garlicbread from "url:../assets/food/garlicbread.webp";
import grains from "url:../assets/food/grains.webp";
import hotdog from "url:../assets/food/hotdog.webp";
import icecream from "url:../assets/food/icecream.webp";
import kebabroll from "url:../assets/food/kebabroll.webp";
import lemon from "url:../assets/food/lemon.webp";
import mango from "url:../assets/food/mango.webp";
import milk from "url:../assets/food/milk.webp";
import mocktail from "url:../assets/food/mocktail.webp";
import momo from "url:../assets/food/momo.webp";
import mutton from "url:../assets/food/mutton.webp";
import noodles from "url:../assets/food/noodles.webp";
import nuts from "url:../assets/food/nuts.webp";
import pancake from "url:../assets/food/pancake.webp";
import pasta from "url:../assets/food/pasta.webp";
import pastry from "url:../assets/food/pastry.webp";
import pizza from "url:../assets/food/pizza.webp";
import plate from "url:../assets/food/plate.webp";
import pot from "url:../assets/food/pot.webp";
import prawn from "url:../assets/food/prawn.webp";
import pudding from "url:../assets/food/pudding.webp";
import rice from "url:../assets/food/rice.webp";
import salad from "url:../assets/food/salad.webp";
import sandwich from "url:../assets/food/sandwich.webp";
import softdrink from "url:../assets/food/softdrink.webp";
import softserve from "url:../assets/food/softserve.webp";
import sushi from "url:../assets/food/sushi.webp";
import taco from "url:../assets/food/taco.webp";
import takeout from "url:../assets/food/takeout.webp";
import tea from "url:../assets/food/tea.webp";
import thali from "url:../assets/food/thali.webp";
import vegetables from "url:../assets/food/vegetables.webp";
import waffle from "url:../assets/food/waffle.webp";
import wrap from "url:../assets/food/wrap.webp";

const localImages = {
    biryani,
    boba,
    bread,
    burger,
    cake,
    cheese,
    chicken,
    chocolate,
    coffee,
    cookie,
    croissant,
    cupcake,
    curry,
    donut,
    egg,
    falafel,
    flatbread,
    fries,
    fruits,
    garlicbread,
    grains,
    hotdog,
    icecream,
    kebabroll,
    lemon,
    mango,
    milk,
    mocktail,
    momo,
    mutton,
    noodles,
    nuts,
    pancake,
    pasta,
    pastry,
    pizza,
    plate,
    pot,
    prawn,
    pudding,
    rice,
    salad,
    sandwich,
    softdrink,
    softserve,
    sushi,
    taco,
    takeout,
    tea,
    thali,
    vegetables,
    waffle,
    wrap,
};

// Picks a picture from a dish/category name. The first match wins, so the more
// specific words (e.g. "biryani") come before the generic ones (e.g. "chicken").
const keywords = [
    [/pizza/i, "pizza"],
    [/burger/i, "burger"],
    [/fries|wedges/i, "fries"],
    [/garlic bread/i, "garlicbread"],
    [/sandwich|toast/i, "sandwich"],
    [/hot ?dog/i, "hotdog"],
    [/taco|nacho/i, "taco"],
    [/biryani|pulao/i, "biryani"],
    [/momo|dumpling/i, "momo"],
    [/sushi/i, "sushi"],
    [/pasta|penne|spaghetti|lasagne|macaroni/i, "pasta"],
    [/noodle|chowmein|hakka|ramen/i, "noodles"],
    [/fried rice/i, "rice"],
    [/manchurian|spring roll|chinese/i, "takeout"],
    [/thali|combo|meal|south indian/i, "thali"],
    [/shawarma|wrap|burrito/i, "wrap"],
    [/roll|frankie/i, "kebabroll"],
    [/ice ?cream|kulfi|sundae|scoop/i, "icecream"],
    [/waffle/i, "waffle"],
    [/pancake/i, "pancake"],
    [/cupcake|muffin/i, "cupcake"],
    [/pastry|cheesecake|slice/i, "pastry"],
    [/cake/i, "cake"],
    [/brownie|chocolate|sweet tooth/i, "chocolate"],
    [/cookie|biscuit/i, "cookie"],
    [/donut|doughnut|vada/i, "donut"],
    [/croissant|puff/i, "croissant"],
    [/coffee|cappuccino|\blatte\b|espresso|mocha/i, "coffee"],
    [/chai|tea\b/i, "tea"],
    [/boba/i, "boba"],
    [/lassi|shake|buttermilk|chaas|milk|dairy/i, "milk"],
    [/coke|cola|soda|drink/i, "softdrink"],
    [/mojito|mocktail|cooler/i, "mocktail"],
    [/lime|lemon|shikanji/i, "lemon"],
    [/gulab jamun|rasmalai|rasgulla|halwa|kheer|jalebi|pudding|phirni|kesari/i, "pudding"],
    [/mango|aam/i, "mango"],
    [/dosa|uttapam|paratha|naan|roti|kulcha|bhature|puri|poori|appam|pesarattu/i, "flatbread"],
    [/idli|curd rice|steamed rice|jeera rice|lemon rice|bisi bele/i, "rice"],
    [/pav|bread|bun/i, "bread"],
    [/falafel|pakoda|kofta|cutlet|bhaji|tikki|samosa|kachori/i, "falafel"],
    [/salad/i, "salad"],
    [/prawn|fish|seafood/i, "prawn"],
    [/egg|omelette|bhurji/i, "egg"],
    [/mutton|lamb|rogan|seekh|galouti|kebab|kabab/i, "mutton"],
    [/korma|masala|makhani|butter chicken|paneer|curry|kadhai|dal|chole|rajma|sambar|gravy|north indian/i, "curry"],
    [/chicken|wings|tandoori|tangdi/i, "chicken"],
    [/cheese/i, "cheese"],
    [/soup|stew|haleem|nihari/i, "pot"],
    [/vegetable|veg\b/i, "vegetables"],
    [/fruit/i, "fruits"],
    [/atta|rice/i, "grains"],
    [/nuts|munchies/i, "nuts"],
];

export function pictureFor(name = "") {
    const match = keywords.find(([pattern]) => pattern.test(name));
    return localImages[match ? match[1] : "plate"];
}

// "local:pizza"  -> bundled picture
// "https://..."  -> used as it is
// anything else  -> treated as a Swiggy image id
export function resolveImage(imageId, name) {
    if (!imageId) return { src: pictureFor(name), isLocal: true };
    if (imageId.startsWith("local:")) {
        return { src: localImages[imageId.slice(6)] || pictureFor(name), isLocal: true };
    }
    if (imageId.startsWith("http")) return { src: imageId, isLocal: false };
    return {
        src: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" + imageId,
        isLocal: false,
    };
}
