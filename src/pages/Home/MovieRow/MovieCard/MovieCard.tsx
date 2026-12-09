import type { Result } from "../../../../services/Services";
import type { UiAction } from "../../../../store/reducers/ui/type";

type MovieGenreRowProps = {
  isPending: boolean;
  isError: boolean;
  data: Result[];
  retry: () => Promise<unknown>;
  selectMovie: (id: number) => UiAction;
};

export default function MovieCardGenre ({ isPending, isError, data, retry, selectMovie }: MovieGenreRowProps) {


    if (isPending) return <div>Loading...</div>;
    if (isError) return <button onClick={() => retry()}>Retry</button>;

    return (
        <div className="flex flex-row w-full max-w-full gap-5 overflow-x-auto">      {/* Main Container */}
            {data.map((d) => (
            <button key={d.id}
                className="flex flex-col borders-3 border-gray-300 rounded-lg hover:border-red-500 hover:border-2 relative shrink-0 w-80" 
                onClick={() => selectMovie(d.id)}>   {/* ยังไม่ได้ทำ selectMovie ---- กดแล้วต้องขึ้น Modal */}
                <div>
                    <img
                        src={`https://image.tmdb.org/t/p/original/${d.backdrop_path}`} 
                        alt={d.title}
                        className="w-full h-full object-cover bg-white" />
                </div>
                <div className="flex absolute bottom-2 left-2 text-left text-white text-shadow-lg/300">
                    {d.title}
                </div>
            </button>
            ))}
        </div>
    );
}