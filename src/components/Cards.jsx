import { datas } from "./db"
function Cards() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {datas.map((data) => (
                    <div
                        key={data.id}
                        className="bg-white rounded-2xl overflow-hidden border border-purple-400 shadow-md hover:shadow-xl hover:shadow-purple-300/60 hover:-translate-y-1 transition-all duration-300 cursor-pointer w-64"
                    >
                        <img
                            src={data.img}
                            alt={data.name}
                            className="w-full h-40 object-cover"
                        />
                        <div className="p-4">
                            <h2 className="text-lg font-semibold text-gray-800 mb-1">
                                {data.name}
                            </h2>
                            <p className="text-sm text-gray-600 mb-3">{data.dsc}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-purple-600 font-bold text-lg">
                                    ${data.price}
                                </span>
                                <button className="bg-purple-500 text-white px-3 py-1 rounded-lg hover:bg-purple-600 transition">
                                    Sifariş et
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Cards;
