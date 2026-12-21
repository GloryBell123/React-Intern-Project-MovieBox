import { Link } from "react-router";
import { type CustomMovie } from "../../../store/reducers/customMovie/type";

export default function CustomCardView({
  customItems,
  handleOnClickMovie,
}: {
  customItems: CustomMovie[];
  handleOnClickMovie: (id: string) => void;
}) {
  return (
    <div>
      {customItems.length === 0 ? (
        <Link
          to="/addMovie"
          className="flex text-white font-bold text-[30px] justify-center"
        >
          ยังไม่มีหนังใน Custom List กด + เพิ่มหนังที่ต้องการได้เลย
        </Link>
      ) : (
        <div className="flex flex-col sm:flex-row w-full max-w-full gap-5 overflow-x-auto p-3 bg-[#2d2d2d] mt-5 items-center sm:items-start">
          {" "}
          {/* Main Container */}
          {customItems.map((d) => (
            <button
              key={d.id}
              className="group flex flex-col border-5 border-gray-300 rounded-lg
                        hover:border-red-500 hover:border-2 hover:scale-105 hover:z-10 transition-scale duration-200
                        relative shrink-0 w-full sm:w-80"
              onClick={() => {
                handleOnClickMovie(d.id);
              }}
            >
              {d.image && (
                <div>
                  <img
                    src={(d.image)}
                    alt={d.title}
                    className="w-full h-full object-cover bg-white"
                  />
                </div>
              )}

              <div className="flex absolute bottom-2 left-2 text-left text-white text-shadow-lg/300">
                {d.title}
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-3 bg-linear-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <h3 className="text-white font-bold">{d.title}</h3>

                {d.overview && (
                  <p className="text-gray-200 text-xs mt-1 line-clamp-2">
                    {d.overview}
                  </p>
                )}

                <div className="flex items-center gap-1 text-[11px] text-gray-300 mt-1.5">
                  {typeof d.vote_average === "number" && (
                    <div>
                      <span className="text-yellow-300">★</span>{" "}
                      <span>{d.vote_average.toFixed(1)}</span>
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
