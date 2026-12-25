import { useState } from "react";
import { resolveImage, pictureFor } from "../../Utils/foodImages";

// Shows a dish/restaurant image. If a remote image fails to load, it switches to
// a matching bundled picture instead of showing a broken image icon.
// showNameOnFallback: for Swiggy images that already have the name printed on them.
export default function FoodImage({ imageId, name, className = "", showNameOnFallback = false }) {
    const [failedId, setFailedId] = useState(null);

    const image = resolveImage(imageId, name);
    const failed = !image.isLocal && failedId === imageId;

    if (image.isLocal || failed) {
        return (
            <div className={`${className} flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 to-orange-200`}>
                <img
                    className="min-h-0 w-full flex-1 object-contain p-3"
                    src={failed ? pictureFor(name) : image.src}
                    alt={name}
                    loading="lazy"
                />
                {failed && showNameOnFallback && (
                    <div className="pb-3 font-semibold text-gray-700">{name}</div>
                )}
            </div>
        );
    }

    return (
        <img
            className={`${className} object-cover`}
            src={image.src}
            alt={name}
            loading="lazy"
            onError={() => setFailedId(imageId)}
        />
    );
}
