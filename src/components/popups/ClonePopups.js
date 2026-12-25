import { Link } from "react-router-dom";
import Modal from "./Modal";

const buttonStyle =
    "mt-6 block rounded-xl bg-[#FF5200] px-5 py-3 text-center font-bold text-white transition hover:bg-orange-700";

// For links that lead to the real Swiggy website.
export function RealSitePopup({ name, link, onClose }) {
    return (
        <Modal title="This is just a clone" onClose={onClose}>
            <p>
                This site is only a clone of Swiggy, made for learning. If you want to
                visit the real {name} page, follow this link.
            </p>
            <a className={buttonStyle} href={link} target="_blank" rel="noreferrer">
                Go to {name} ↗
            </a>
        </Modal>
    );
}

// For sections that are not built in this project (Instamart and Dineout).
export function NotBuiltPopup({ name, onClose }) {
    return (
        <Modal title="Not available here" onClose={onClose}>
            <p>
                This is a clone site, and {name} isn't part of it. Only the restaurant
                features are built: menus, dish search and cart.
            </p>
            <Link className={buttonStyle} to="/Restaurants">
                Explore restaurants
            </Link>
        </Modal>
    );
}
