# 🍔 Swiggy Clone

A modern **Swiggy-inspired food ordering application** built with **React**, **Redux Toolkit**, **Tailwind CSS**, and **React Router**.

The application consumes restaurant and menu data from the **Swiggy API**. Since the API enforces **CORS restrictions**, a CORS proxy is used during development. A dedicated backend using **Node.js** and **Express.js** is planned to remove this dependency and enable deployment.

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
* 🔄 Live restaurant and menu data from the Swiggy API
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
| Swiggy API        | Restaurant & menu data  |

---

## 📂 Project Structure

```text
src/
├── components/
├── utils/
├── stored/
├── storedSlices/
├── assets/
├── App.js
└── index.js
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

---

## ⚠️ Note

The Swiggy API restricts direct browser requests due to **CORS policies**.

To enable development, the application currently uses a **CORS proxy**.

The next version of this project will include a **Node.js + Express.js backend** that securely fetches data from the Swiggy API and serves it to the frontend, allowing the application to be deployed without relying on a proxy.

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
