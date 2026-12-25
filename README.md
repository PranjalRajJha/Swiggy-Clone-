# 🍔 Swiggy Clone

A modern **Swiggy-inspired food ordering application** built with **React**, **Redux Toolkit**, **Tailwind CSS**, and **React Router**.

Restaurants and menus come from a **local data file** shaped like the Swiggy API, so the app needs no CORS proxy or backend and can be deployed as a static site. The data is a snapshot, not live.

---

## ✨ Features

* 🔍 Real-time restaurant search
* 🥗 Veg / Non-Veg filtering
* 🍽 Browse restaurant menus
* 🛒 Dynamic cart management
* ➕ Add, remove, and update item quantities
* ⚡ Global state management using Redux Toolkit
* 📄 Client-side routing with React Router
* 📱 Responsive UI for multiple screen sizes
* 📦 Local restaurant and menu data, with no API or proxy needed
* ⏳ Shimmer loading effect for improved user experience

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

---

## 📚 What I Learned

While building this project, I gained hands-on experience with:

* Building reusable React components
* Managing global application state with Redux Toolkit
* React Router and client-side navigation
* API integration and asynchronous data fetching
* Responsive UI development using Tailwind CSS
* Performance optimization through component organization
* Working around browser CORS restrictions during development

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

## 🗂️ Editing the Data

* `src/Utils/swiggyData.js`: restaurants and dishes. Copy a block to add a restaurant.
* `npm run refresh-data`: replaces that file with a fresh snapshot from Swiggy. It runs in Node, where CORS does not apply.
* `src/Utils/foodImages.js`: chooses a picture from the dish name.
* `src/Utils/api.js`: the only file that knows where data comes from. Change it if you add a backend.

---

## 🌐 Deployment

Import the repository on **Vercel** or **Netlify**. The build command (`npm run build`), output folder (`dist`) and page-refresh rewrites are already configured in `vercel.json` and `netlify.toml`.

---

## 🎨 Credits

Food pictures in `src/assets/food` are [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT licence, © Microsoft Corporation). This is a learning project and is not affiliated with Swiggy.

---

## 🚀 Future Improvements

* 🔐 User Authentication
* ❤️ Favorites / Wishlist
* 💳 Payment Integration
* 📦 Order Tracking
* 🌙 Dark Mode
* ⚙️ Backend using Node.js + Express.js
* 🍃 MongoDB Integration
* 🚀 Full MERN Deployment

---

## 👨‍💻 Author

**Pranjal Raj Jha**

If you found this project interesting, feel free to ⭐ the repository.
