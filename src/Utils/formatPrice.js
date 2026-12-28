// Turns a price in paise into rupees for display.
// 118500 -> "₹1185" and 473430 -> "₹4734.30"
export function formatPrice(paise) {
    return `₹${(paise / 100).toFixed(2).replace(".00", "")}`;
}
