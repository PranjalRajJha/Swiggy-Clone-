// Saves a snapshot of real Swiggy restaurants and menus to src/Utils/swiggyData.js.
// Run with: npm run refresh-data
// It works because CORS only restricts browsers, not Node.
// The file is only replaced if enough menus were fetched successfully.

const fs = require("fs");
const path = require("path");

const OUTPUT = path.join(__dirname, "../src/Utils/swiggyData.js");
// Swiggy lists about 25 restaurants per location, so several areas are combined.
const LOCATIONS = [
    "lat=28.6139&lng=77.2090", // Central Delhi
    "lat=28.7041&lng=77.1025", // North-west Delhi
    "lat=28.5245&lng=77.2066", // South Delhi
    "lat=28.6280&lng=77.3649", // Noida
    "lat=28.4595&lng=77.0266", // Gurgaon
    "lat=28.5921&lng=77.0460", // Dwarka
    "lat=28.6304&lng=77.2773", // Laxmi Nagar
];
const TOTAL_RESTAURANTS = 50;
const MAX_SECTIONS = 8;
const MAX_DISHES = 8; // per section
const MIN_RESTAURANTS = 40; // keep the old data if fewer than this are fetched
const BATCH_SIZE = 3; // menus fetched at the same time

async function getJson(url) {
    const response = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
}

function toDish({ card: { info } }) {
    const price = info.defaultPrice ?? info.price ?? info.finalPrice;
    if (!price) return null;
    const rating = info.ratings?.aggregatedRating;
    const description = (info.description || "").replace(/\s+/g, " ").trim();
    return [
        info.name.replace(/\s+/g, " ").trim(),
        price / 100,
        Boolean(info.isVeg),
        Number(rating?.rating) || null,
        rating?.ratingCountV2 || "",
        description.length > 140 ? description.slice(0, 137) + "..." : description,
        ...(info.imageId ? [info.imageId] : []),
    ];
}

function toMenu(data) {
    const cards = data.data.cards.find((card) => card.groupedCard)
        ?.groupedCard.cardGroupMap?.REGULAR?.cards || [];
    const sections = cards
        .map((item) => item.card?.card)
        .filter((card) => card?.title)
        .flatMap((card) => card.categories || [card]);

    const menu = {};
    for (const { title, itemCards = [] } of sections) {
        if (Object.keys(menu).length === MAX_SECTIONS) break;
        const dishes = itemCards.map(toDish).filter(Boolean).slice(0, MAX_DISHES);
        if (dishes.length && !menu[title]) menu[title] = dishes;
    }
    return menu;
}

function toFile(restaurants) {
    const text = (value) => JSON.stringify(value);
    const blocks = restaurants.map(({ menu, ...info }) => {
        const fields = Object.entries(info).map(([key, value]) => `        ${key}: ${text(value)},`);
        const sections = Object.entries(menu).map(([title, dishes]) =>
            `            ${text(title)}: [\n` +
            dishes.map((dish) => `                [${dish.map((v) => v === true ? "VEG" : v === false ? "NON" : text(v)).join(", ")}],`).join("\n") +
            "\n            ],"
        );
        return `    {\n${fields.join("\n")}\n        menu: {\n${sections.join("\n")}\n        },\n    },`;
    });
    return `// Local data used instead of the live Swiggy API.
// Snapshot of Swiggy (Delhi NCR) taken on ${new Date().toISOString().slice(0, 10)}. Refresh it with: npm run refresh-data
// Refreshing replaces this whole file, including anything added by hand.
//
// To add a restaurant: copy a block, give it a new unique id, and edit it.
// Each dish is: [name, price in ₹, VEG or NON, rating, number of ratings, description, picture]
// Picture can be a Swiggy image id, "local:pizza" (see foodImages.js) or an https:// link.
// Leave it out and one is chosen from the dish name.

const VEG = true;
const NON = false;

export const restaurants = [
${blocks.join("\n")}
];
`;
}

async function fetchRestaurant({ info, location }) {
    try {
        const menu = toMenu(await getJson(
            `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&${location}&restaurantId=${info.id}`
        ));
        if (!Object.keys(menu).length) throw new Error("empty menu");
        console.log("saved  ", info.name);
        return {
            id: info.id,
            name: info.name,
            image: info.cloudinaryImageId,
            rating: info.avgRating,
            time: info.sla?.slaString,
            cuisines: info.cuisines || [],
            veg: Boolean(info.veg),
            menu,
        };
    } catch (error) {
        console.log("skipped", info.name, "-", error.message);
        return null;
    }
}

async function main() {
    // One outlet per brand: the first one found is kept.
    const found = new Map();
    for (const location of LOCATIONS) {
        try {
            const list = await getJson(`https://www.swiggy.com/dapi/restaurants/list/v5?${location}`);
            for (const item of list.data.cards) {
                const group = item.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
                for (const { info } of group) {
                    if (!info.avgRating) continue; // new places have no rating to show
                    const brand = info.name.trim().toLowerCase();
                    if (!found.has(brand)) found.set(brand, { info, location });
                }
            }
        } catch (error) {
            console.log("skipped location", location, "-", error.message);
        }
    }

    const candidates = [...found.values()];
    const restaurants = [];
    while (candidates.length && restaurants.length < TOTAL_RESTAURANTS) {
        const size = Math.min(BATCH_SIZE, TOTAL_RESTAURANTS - restaurants.length);
        const batch = await Promise.all(candidates.splice(0, size).map(fetchRestaurant));
        restaurants.push(...batch.filter(Boolean));
        await new Promise((resolve) => setTimeout(resolve, 500));
    }

    if (restaurants.length < MIN_RESTAURANTS) {
        throw new Error(`Only ${restaurants.length} menus fetched, so the old data was kept.`);
    }
    fs.writeFileSync(OUTPUT, toFile(restaurants));
    console.log(`Wrote ${restaurants.length} restaurants.`);
}

main().catch((error) => {
    console.error("Refresh failed:", error.message);
    process.exit(1);
});
