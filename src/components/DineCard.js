export default function DineCard({ restData }) {
    return (
        <div className="w-80 flex-none">
        <a href={restData.cta.link} target="_blank">
            <div className="relative rounded-xl overflow-hidden">

                <img
                    className="w-full h-56 object-cover"
                    src={
                        "https://media-assets.swiggy.com/swiggy/image/upload/" +
                        restData?.info?.mediaFiles?.[0]?.url
                    }
                    alt={restData?.info?.name}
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
        </a>
        </div>
    );
}