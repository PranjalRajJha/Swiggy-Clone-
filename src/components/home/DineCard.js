import FoodImage from "../common/FoodImage";
export default function DineCard({ restData, onSelect }) {
    return (
        <div className="w-80 flex-none">
        <button className="block w-full cursor-pointer text-left" onClick={onSelect}>
            <div className="relative rounded-xl overflow-hidden">

                <FoodImage
                    className="w-full h-56"
                    imageId={restData?.info?.mediaFiles?.[0]?.url}
                    name={restData?.info?.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <div className="absolute bottom-4 left-4 right-14">
                    <h2 className="text-white font-bold text-xl truncate">
                        {restData?.info?.name}
                    </h2>
                </div>

                <div className="absolute bottom-4 right-4 text-white font-semibold">
                    ⭐ {restData?.info?.rating?.value}
                </div>
               

            </div>
        </button>
        </div>
    );
}