import { useState } from "react";

const cities = [
    "Delhi", "Mumbai", "Bangalore", "Hyderabad", "Pune", "Chennai", "Kolkata",
    "Ahmedabad", "Jaipur", "Lucknow", "Chandigarh", "Gurgaon", "Noida", "Indore",
    "Bhopal", "Patna", "Ranchi", "Kochi", "Goa", "Surat", "Nagpur", "Bhubaneswar",
    "Guwahati", "Dehradun", "Varanasi",
];

// Location box with city suggestions. It only fills the box:
// the restaurant data in this project is for Delhi.
export default function CitySearch() {
    const [city, setCity] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const text = city.trim().toLowerCase();
    // Show the whole list again when a full city name is already chosen.
    const isChosen = cities.some((name) => name.toLowerCase() === text);
    const matches = isChosen
        ? cities
        : cities.filter((name) => name.toLowerCase().includes(text));

    function choose(name) {
        setCity(name);
        setIsOpen(false);
    }

    return (
        <div className="relative w-full lg:w-[40%]">
            <input
                className="w-full bg-white text-lg lg:text-xl p-5 rounded-2xl shadow-md"
                placeholder="Delhi India"
                aria-label="Choose your city"
                autoComplete="off"
                value={city}
                onFocus={() => setIsOpen(true)}
                onClick={() => setIsOpen(true)}
                onBlur={() => setIsOpen(false)}
                onChange={(e) => {
                    setCity(e.target.value);
                    setIsOpen(true);
                }}
                onKeyDown={(e) => {
                    if (e.key === "Enter" && text && matches.length) {
                        choose(isChosen ? cities.find((name) => name.toLowerCase() === text) : matches[0]);
                    }
                    if (e.key === "Escape") setIsOpen(false);
                }}
            />

            {isOpen && (
                <ul className="absolute left-0 right-0 top-full z-20 mt-2 max-h-64 overflow-y-auto rounded-2xl bg-white py-2 text-lg text-gray-800 shadow-xl">
                    {matches.map((name) => (
                        <li key={name}>
                            <button
                                type="button"
                                tabIndex={-1}
                                className="w-full cursor-pointer px-5 py-3 text-left hover:bg-orange-100"
                                // Keeps the box focused so the click is not lost.
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => choose(name)}
                            >
                                📍 {name}
                            </button>
                        </li>
                    ))}
                    {matches.length === 0 && (
                        <li className="px-5 py-3 text-gray-500">No matching city</li>
                    )}
                </ul>
            )}
        </div>
    );
}
