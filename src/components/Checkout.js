import { useSelector } from "react-redux";

export default function Checkout() {

    const items = useSelector(state => state.cartSlice.items);

    const total = items.reduce(
        (sum, item) =>
            sum + ((item.defaultPrice || item.price || item.finalPrice) / 100) * item.quantity,
        0
    );

    return (
        <div className="min-h-screen bg-gray-100 py-10">

            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">

                <h1 className="text-4xl font-bold mb-8">
                    🛒 Your Cart
                </h1>

                {items.length === 0 ? (

                    <div className="text-center py-20">

                        <p className="text-2xl text-gray-500">
                            Your cart is empty
                        </p>

                    </div>

                ) : (

                    <>
                        <div className="space-y-6">

                            {items.map(item => {

                                const price =
                                    (item.defaultPrice ||
                                        item.price ||
                                        item.finalPrice) / 100;

                                return (

                                    <div
                                        key={item.id}
                                        className="flex justify-between items-center border-b pb-5"
                                    >

                                        <div className="flex gap-5">

                                            <img
                                                className="w-24 h-24 rounded-xl object-cover"
                                                src={
                                                    "https://media-assets.swiggy.com/swiggy/image/upload/" +
                                                    item.imageId
                                                }
                                                alt={item.name}
                                            />

                                            <div>

                                                <h2 className="font-semibold text-xl">
                                                    {item.name}
                                                </h2>

                                                <p className="text-gray-500 mt-1">
                                                    Qty : {item.quantity}
                                                </p>

                                            </div>

                                        </div>

                                        <div className="text-right">

                                            <p className="font-bold text-xl">
                                                ₹{price * item.quantity}
                                            </p>

                                        </div>

                                    </div>

                                );

                            })}

                        </div>

                        <div className="mt-10 border-t pt-8 flex justify-between items-center">

                            <div>

                                <p className="text-2xl font-semibold">
                                    Total
                                </p>

                                <p className="text-4xl font-bold text-green-600">
                                    ₹{total}
                                </p>

                            </div>

                            <button
                                className="bg-orange-500 hover:bg-orange-600 transition text-white px-8 py-4 rounded-xl text-lg font-semibold"
                            >
                                Proceed to Payment
                            </button>

                        </div>

                        

                    </>
                )}

            </div>
            <div className="text-center font-bold text-2xl font-sans">Made By Pranjal</div>

        </div>
    );
}