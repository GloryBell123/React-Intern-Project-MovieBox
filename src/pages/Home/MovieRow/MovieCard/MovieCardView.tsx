import { movieImage } from "../../../../utils/Utils";
import { type MovieRowProps } from "../../../../types/MovieCardView";
import { MovieCardViewModel } from "./MovieCardViewModel.ts";
import IsLoadingCard from "../../../../components/IsLoading/IsLoadingCard.tsx";

export default function MovieCardView(props: MovieRowProps) {
  const { isPending, isError, data, retry, handleOnClickMovie } = props;

  const { overflowRef, handlePrevClick, handleNextClick, isInMyListFnc } =
    MovieCardViewModel(props);

  if (isPending)
    return (
      <div>
        <IsLoadingCard />
      </div>
    );
  if (isError) return <button onClick={() => retry()}>Retry</button>;

  return (
    <div className="relative">
      <div
        ref={overflowRef}
        className="flex flex-row w-full max-w-full gap-5 overflow-x-auto p-3 snap-x
                    scrollbar-thumb-[#9f9f9f] scrollbar-track-[#2c2c2c]"
      >
        {" "}
        {/* Main Container */}
        {data.map((d) => {
          const isInMyList = isInMyListFnc(d.id);
          return (
            <button
              key={d.id}
              className="group flex flex-col
                        hover:border-red-500 hover:border-2 hover:scale-110 hover:z-10 transition-scale duration-200
                        relative shrink-0 w-40 sm:w-80
                        snap-start"
              // onClick={() => selectMovie(d.id)}>
              onClick={() => {
                handleOnClickMovie(d.id);
              }}
            >
              {d.backdrop_path && (
                <div>
                  <img
                    src={movieImage(d.backdrop_path)}
                    alt={d.title}
                    className="w-full h-full object-cover bg-white rounded-lg"
                  />
                </div>
              )}
              <div className="flex absolute bottom-2 left-2 text-left text-white text-shadow-lg/300">
                {d.title}
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-3 bg-linear-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <div className="flex absolute top-0 right-2">
                  {isInMyList ? (
                    <span className="group-hover:text-red-500 text-[22px]">
                      ♥
                    </span>
                  ) : (
                    <span className="group-hover:text-white text-[22px]">
                      ♥
                    </span>
                  )}
                </div>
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
                  {d.release_date && (
                    <div>
                      <span>•</span> <span>{d.release_date.slice(0, 4)}</span>
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={handlePrevClick}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-30 p-2 bg-black/50 hover:border text-white font-bold cursor-pointer hover:scale-110 rounded-lg"
      >
        {`<`}
      </button>
      <button
        type="button"
        onClick={handleNextClick}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-30 p-2 hover:border bg-black/50 text-white font-bold cursor-pointer hover:scale-110 rounded-lg"
      >
        {`>`}
      </button>
    </div>
  );
}
