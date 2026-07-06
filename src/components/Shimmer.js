export default function Shimmer() {
    return (
        <div className="max-w-7xl mx-auto mt-10 px-4">
            <div className="flex flex-wrap gap-8 justify-center">
                {Array(12)
                    .fill("")
                    .map((_, index) => (
                        <div
                            key={index}
                            className="w-72 animate-pulse"
                        >
                            <div className="bg-gray-300 h-44 rounded-2xl"></div>

                            <div className="mt-4 h-6 bg-gray-300 rounded w-3/4"></div>

                            <div className="mt-3 h-4 bg-gray-300 rounded w-1/2"></div>

                            <div className="mt-3 h-4 bg-gray-300 rounded w-2/3"></div>
                        </div>
                    ))}
            </div>
        </div>
    );
}