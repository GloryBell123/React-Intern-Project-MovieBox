import { type Result } from "../../../../types/service";
import { type selectAction } from "../../../../store/reducers/selectMovieID/type";
import { movieImage } from "../../../../utils/Utils";

type MovieRowProps = {
  isPending: boolean;
  isError: boolean;
  data: Result[];
  retry: () => Promise<unknown>;
  selectMovie: (id: number) => selectAction;
  handleOnClickMovie: (id: number) => void;
};

export default function MovieCardView({
  isPending,
  isError,
  data,
  retry,
  handleOnClickMovie,
}: MovieRowProps) {
  if (isPending) return <div>Loading...</div>;
  if (isError) return <button onClick={() => retry()}>Retry</button>;

  // Load more for next page
  // Load more for next page
  // Load more for next page
  // Load more for next page

  return (
    <div className="flex flex-row w-full max-w-full gap-5 overflow-x-auto p-3 bg-[#2d2d2d]">
      {" "}
      {/* Main Container */}
      {data.map((d) => (
        <button
          key={d.id}
          className="group flex flex-col border-5 border-gray-300 rounded-lg
                        hover:border-red-500 hover:border-2 hover:scale-110 hover:z-10 transition-scale duration-200
                        relative shrink-0 w-40 sm:w-80"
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
              {d.release_date && (
                <div>
                  <span>•</span> <span>{d.release_date.slice(0, 4)}</span>
                </div>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
