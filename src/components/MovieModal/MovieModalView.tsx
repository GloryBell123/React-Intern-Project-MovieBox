import MovieModalViewModel from "./MovieModalViewModel.ts"
import { type MovieId } from "../../store/reducers/ui/type.ts";

function MovieModalView({movieId}: { movieId: MovieId }) {
  const { movieDetail, isPending, isError, refetch, onClose} = MovieModalViewModel({movieId});
  console.log(movieDetail)

  if (isPending) return <div className="flex justify-center items-center fixed inset-0 bg-black/70">
                          Loading Detail...
                        </div>;
  if (isError) return <button onClick={() => refetch()}>Retry</button>;

  return (
    <div className="flex justify-center items-center fixed inset-0 bg-black/70">
        <div className="flex bg-gray-400 rounded-xl p-4">
            <div>
                {movieDetail?.title}
            </div>
            <button onClick={onClose} className="border rounded-full w-7 h-7">X</button>
        </div>
    </div>
  )
}

export default MovieModalView