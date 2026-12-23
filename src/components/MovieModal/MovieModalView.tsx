import MovieModalViewModel from "./MovieModalViewModel.ts";
import { type MovieId } from "../../store/reducers/selectMovieID/type.ts";
import { runtimeConvert, movieImage, trailerLink } from "../../utils/Utils.tsx";

function MovieModalView({ movieId }: { movieId: MovieId }) {
  const {
    movieDetail,
    isPending,
    isError,
    refetch,
    pressESC,
    clickBackground,
    modalRef,
    trailer,
    handleOnCloseModal,
    isInMyList,
    IsInCustomList,
    handleToggleMyList,
    handleDeleteCustomList,
    handleEditCustomList,
  } = MovieModalViewModel({ movieId });

  const image =
    typeof movieDetail === "object" && "backdrop_path" in movieDetail
      ? movieImage(movieDetail.backdrop_path)
      : typeof movieDetail === "string"
        ? undefined
        : movieDetail?.image;

  if (isPending)
    return (
      <div className="flex justify-center items-center fixed inset-0 bg-black/70 text-white">
        Loading Detail...
      </div>
    );
  if (isError) return <button onClick={() => refetch()}>Retry</button>;

  return (
    <div
      ref={modalRef}
      onClick={clickBackground}
      onKeyDown={pressESC}
      tabIndex={0}
      className="flex flex-col justify-center items-center fixed inset-0 bg-black/70 z-30 overflow-y-auto"
    >
      <div className="mt-2 min-w-70 w-70 sm:min-w-120 sm:w-120 md:min-w-160 md:w-160 lg:min-w-[45%] lg:w-[45%]">
        <div className="flex bg-black rounded-xl p-4 relative">
          {trailer ? (
            <iframe
              src={trailerLink(trailer.key)}
              className="aspect-video rounded-lg"
            />
          ) : (
            <img src={image} className="w-full" />
          )}
          <div className="font-bold text-[30px] absolute bottom-0 text-white">
            {typeof movieDetail === "string" ? undefined : movieDetail?.title}
          </div>
          <button
            onClick={handleOnCloseModal}
            className="flex border rounded-full sm:w-8 sm:h-8 w-5 h-5 items-center justify-center cursor-pointer hover:bg-[#b8b8b8] bg-white font-bold absolute top-3 right-3"
          >
            X
          </button>
        </div>

        <div className="flex bg-[#181818] rounded-xl p-4">
          <div className="flex flex-col gap-4 w-full">
            <div className="flex flex-col gap-1">
              <div className="flex gap-1">
                <span className="text-yellow-300">★</span>
                <span className="font-semibold text-white">
                  {typeof movieDetail === "string"
                    ? undefined
                    : movieDetail?.vote_average?.toFixed(1)}
                </span>
                <span className="text-white">/ 10</span>
                <span className="text-gray-300">
                  {typeof movieDetail === "object" &&
                  "vote_count" in movieDetail
                    ? `(${movieDetail.vote_count} Vote) `
                    : ""}
                </span>
              </div>
              <div>
                {typeof movieDetail === "object" &&
                  "release_date" in movieDetail &&
                  movieDetail.release_date && (
                    <div className="flex gap-1 text-gray-300">
                      <span>{movieDetail.release_date.slice(0, 4)}</span>
                      <span>•</span>
                      <span>{runtimeConvert(movieDetail.runtime)}</span>
                    </div>
                  )}
              </div>
              <span className="flex flex-wrap gap-2 text-center items-center">
                {typeof movieDetail === "object" &&
                  "genres" in movieDetail &&
                  movieDetail.genres?.map((g) => (
                    <a
                      href={`#${g.name}`}
                      onClick={handleOnCloseModal}
                      className="flex items-center justify-center border border-gray-400 py-1 px-2 sm:px-4 rounded-2xl cursor-pointer text-gray-300 text-[12px] sm:text-[16px]"
                      key={g.id}
                    >
                      {g.name}
                    </a>
                  ))}
              </span>
            </div>

            <div>
              <div className="font-semibold text-[20px] text-white">
                Overview
              </div>
              {typeof movieDetail !== "string" && movieDetail?.overview ? (
                <div className="w-full text-gray-300 max-h-15 overflow-y-auto">
                  {movieDetail.overview}
                </div>
              ) : (
                <div className="w-full text-gray-300">No Overview to show</div>
              )}
            </div>

            <div className="flex gap-1 justify-between mt-3">
              {IsInCustomList ? (
                <div className="flex flex-row gap-2">
                  <button
                    onClick={handleEditCustomList}
                    className="flex gap-1 border hover:border-red-500 bg-white py-1 px-2 sm:py-3 sm:px-3 rounded-xl font-bold cursor-pointer group text-[10px] sm:text-[16px]"
                  >
                    <span>Edit Movie</span>
                  </button>
                  <button
                    onClick={handleDeleteCustomList}
                    className="flex gap-1 border hover:border-red-500 bg-white py-1 px-2 sm:py-3 sm:px-3 rounded-xl font-bold cursor-pointer group text-[10px] sm:text-[16px]"
                  >
                    <span>Delete Custom List</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleToggleMyList}
                  className="flex gap-1 border hover:border-red-500 bg-white py-1 px-2 sm:py-3 sm:px-6 rounded-xl font-bold cursor-pointer group text-[10px] sm:text-[16px]"
                >
                  <span className="group-hover:text-red-500">
                    {isInMyList ? "♥" : "♡"}
                  </span>
                  <span>{isInMyList ? "In My List" : "Add to My List"}</span>
                </button>
              )}

              <div
                className="flex gap-1.5 items-center justify-center hover:bg-gray-800 cursor-pointer text-[10px] sm:text-[16px]"
                onClick={handleOnCloseModal}
              >
                <div className="flex text-end text-gray-300">
                  Click the background to close or
                </div>
                <span className="font-bold text-white">CLICK HERE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModalView;
