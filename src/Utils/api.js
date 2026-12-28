// The only file that knows where the data comes from.
// It returns the local data in the same shape as the Swiggy API, so the
// components do not care. If you build a backend later, change only this file.

import { restaurants } from "./swiggyData";

function toDishCard(dish, id) {
    const [name, price, isVeg, rating, ratingCount, description, image] = dish;

    const info = {
        id,
        name,
        description,
        imageId: image,
        price: price * 100, // Swiggy sends prices in paise
        ratings: {
            aggregatedRating: { rating: rating && String(rating), ratingCountV2: ratingCount },
        },
    };
    // Swiggy only sends isVeg for veg dishes, and the filters rely on that.
    if (isVeg) info.isVeg = 1;

    return { card: { info } };
}

// Replaces /dapi/restaurants/list/v5
export async function getRestaurants() {
    return restaurants.map((restaurant) => ({
        info: {
            id: restaurant.id,
            name: restaurant.name,
            cloudinaryImageId: restaurant.image,
            avgRating: restaurant.rating,
            cuisines: restaurant.cuisines,
            sla: { slaString: restaurant.time },
            veg: Boolean(restaurant.veg),
        },
    }));
}

// Replaces /mapi/menu/pl?restaurantId=...
// Returns the menu sections, or an empty list for an unknown restaurant.
export async function getMenu(restaurantId) {
    const restaurant = restaurants.find((item) => item.id === restaurantId);
    if (!restaurant) return [];

    return Object.entries(restaurant.menu).map(([title, dishes]) => ({
        card: {
            card: {
                title,
                // A dish can be listed in two sections. Using its name and price as the
                // id makes both copies count as one item in the cart.
                itemCards: dishes.map((dish) =>
                    toDishCard(dish, `${restaurantId}-${dish[0]}-${dish[1]}`)
                ),
            },
        },
    }));
}
