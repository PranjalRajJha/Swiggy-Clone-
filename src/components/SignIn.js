import { useState } from "react";
import Modal from "./Modal";

// Plain UI only: nothing typed here is read, saved or sent anywhere.
export default function SignIn({ onClose }) {
    const [submitted, setSubmitted] = useState(false);
    const inputStyle = "mt-1 w-full rounded-xl border border-gray-300 p-3";

    return (
        <Modal title="Sign in" onClose={onClose}>
            <p className="rounded-xl bg-orange-50 p-3 text-sm text-orange-800">
                This is just plain UI. It doesn't sign you in, and nothing you type is
                sent or saved. Please don't enter a real password.
            </p>

            <form
                className="mt-4 space-y-4"
                autoComplete="off"
                onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                }}
            >
                <label className="block font-semibold">
                    ID
                    <input className={inputStyle} type="text" placeholder="Demo ID" autoComplete="off" />
                </label>
                <label className="block font-semibold">
                    Password
                    <input className={inputStyle} type="password" placeholder="Demo password" autoComplete="new-password" />
                </label>
                <button
                    type="submit"
                    className="w-full cursor-pointer rounded-xl bg-black p-3 font-bold text-white hover:bg-neutral-800"
                >
                    Sign in
                </button>
                {submitted && (
                    <p role="status" className="text-center text-sm text-gray-600">
                        Demo only, so nothing happens here 🙂
                    </p>
                )}
            </form>
        </Modal>
    );
}
