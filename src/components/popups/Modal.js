import { useEffect, useRef } from "react";

// Base popup box. Closes with ✕, the Esc key or a click outside the box.
export default function Modal({ title, onClose, children }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-label={title}
            onCancel={(e) => {
                e.preventDefault();
                onClose();
            }}
            onClick={(e) => e.target === dialogRef.current && onClose()}
            className="m-auto w-[90%] max-w-md rounded-2xl bg-white p-0 font-sans text-gray-800 shadow-2xl backdrop:bg-black/60"
        >
            <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                    <h2 className="text-2xl font-bold">{title}</h2>
                    <button
                        type="button"
                        aria-label="Close"
                        className="cursor-pointer px-2 text-xl text-gray-500 hover:text-black"
                        onClick={onClose}
                    >
                        ✕
                    </button>
                </div>
                <div className="mt-4">{children}</div>
            </div>
        </dialog>
    );
}
