# 🍔 Swiggy Clone

A **Swiggy-inspired food ordering frontend** built with **React**, **Redux Toolkit**, **Tailwind CSS** and **React Router**.

### 🔗 [Live Demo](https://swiggy-clone-mu-ten.vercel.app/)

Browse 50 restaurants from Delhi NCR with over 2,300 dishes, filter and search their menus, and build a cart.

> This is a learning project and is not affiliated with Swiggy. The restaurant data is a saved snapshot from December 2026, so prices, ratings and menus are not live. No real orders, sign-ins or payments are possible.

---

## ✨ Features

* 🏪 50 restaurants with their menus, prices, ratings and photos
* 🔍 Search for a dish within a restaurant
* 🥗 Veg / Non-Veg filtering
* 🛒 Cart with add, remove and quantity controls, and a checkout page with the total
* 📍 Location box with city suggestions (display only: the restaurants are always from Delhi NCR)
* 💬 Popups that explain which sections are not part of this clone
* 🔐 Sign in box (UI only: nothing typed is sent or saved)
* 🖼️ Backup pictures if a food or restaurant photo fails to load
* ⏳ Shimmer loading effect
* 📱 Responsive layout

---

## 🛠️ Tech Stack

| Technology        | Purpose                 |
| ----------------- | ----------------------- |
| React             | Component-based UI      |
| Redux Toolkit     | Global state management |
| React Router      | Client-side routing     |
| Tailwind CSS      | Styling                 |
| Parcel            | Bundler                 |
| JavaScript (ES6+) | Application logic       |
| Local data file   | Restaurant & menu data  |
| Vercel            | Hosting                 |

---

## 📂 Project Structure

```text
src/
├── script.js              # Starting point: all page routes
├── index.html
├── index.css
├── pages/                 # One file per page
│   ├── Home.js            # /
│   ├── RestaurantList.js  # /Restaurants
│   ├── RestaurantMenu.js  # /city/:city/:id
│   ├── SearchFood.js      # /city/delhi/:id/search
│   └── Checkout.js        # /Checkout
├── components/
│   ├── layout/            # Header, Footer, RestaurantHeader, RestaurantLayout
│   ├── home/              # Home page sections: food, groceries, dineout, city search
│   ├── restaurant/        # RestaurantCard, MenuCard, DishItem
│   ├── popups/            # Modal (base), SignIn, ClonePopups
│   └── common/            # Shared: FoodImage, Shimmer
├── store/                 # Redux store and cart slice
├── Utils/                 # Data files, api.js and foodImages.js
└── assets/food/           # Built-in backup pictures
scripts/
└── refresh-data.js        # Fetches a fresh snapshot from Swiggy
```

### Where do I change...?

| I want to change | Open |
| --- | --- |
| A page address (route) | `src/script.js` |
| Home page top section and its buttons | `src/components/layout/Header.js` |
| Popup text | `src/components/popups/ClonePopups.js` |
| Sign in box | `src/components/popups/SignIn.js` |
| Cities in the location box | `src/components/home/CitySearch.js` |
| How a restaurant card looks | `src/components/restaurant/RestaurantCard.js` |
| How a dish looks in the menu | `src/components/restaurant/DishItem.js` |
| Cart logic | `src/store/cartSlice.js` |
| Restaurants and dishes | `src/Utils/swiggyData.js` |

---

## 🚀 Getting Started

Clone the repository

```bash
git clone https://github.com/PranjalRajJha/Swiggy-Clone-.git
```

Navigate to the project

```bash
cd Swiggy-Clone-
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm start
```

Then open http://localhost:1234.

| Command | What it does |
| --- | --- |
| `npm start` | Runs the app locally |
| `npm run build` | Creates the production build in `dist/` |
| `npm run refresh-data` | Fetches a new restaurant snapshot (see below) |

---

## 📚 What I Learned

While building this project, I gained hands-on experience with:

* Building reusable React components
* Managing global application state with Redux Toolkit
* React Router and client-side navigation
* API integration and asynchronous data fetching
* Responsive UI development using Tailwind CSS
* Performance optimization through component organization
* Solving the CORS problem by saving API data to a local file instead of depending on a proxy
* Deploying a single-page app to Vercel

---

## 🗂️ How the Data Works

Swiggy's API blocks browser requests through **CORS** and changes often, so the app never calls it. A Node.js script, where CORS does not apply, saves a snapshot to a local file that ships with the app.

* `src/Utils/swiggyData.js`: the restaurants and dishes. Copy a block to add your own restaurant.
* `src/Utils/api.js`: gives that data to the pages. This is the only file to change if a backend is added later.
* `src/Utils/foodImages.js`: chooses a backup picture from the dish name.

`npm run refresh-data` replaces `swiggyData.js` with a new snapshot, **including anything added by hand**. If it gets fewer than 40 restaurants, it keeps the existing data.

Photos still load from Swiggy's image server.

---

## 🌐 Deployment

The live site is hosted on **Vercel**. The build command, output folder and page-refresh rewrites are set in `vercel.json`. The same setup for Netlify is in `netlify.toml`.

---

## 🎨 Credits

Food pictures in `src/assets/food` are [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT licence, © Microsoft Corporation).

---

## 🔮 Future Improvements

* 🔐 Real user authentication
* ❤️ Favorites / Wishlist
* 💳 Payment Integration
* 📦 Order Tracking
* 🌙 Dark Mode
* ⚙️ Backend using Node.js + Express.js
* 🍃 MongoDB Integration
* 🏙️ Restaurants for the selected city

---

## 👨‍💻 Author

**Pranjal Raj Jha**

If you found this project interesting, feel free to ⭐ the repository.
