import { type Result } from "./service";
import { type selectAction } from "../store/reducers/selectMovieID/type";

export type MovieRowProps = {
  isPending: boolean;
  isError: boolean;
  data: Result[];
  retry: () => Promise<unknown>;
  selectMovie: (id: number) => selectAction;
  handleOnClickMovie: (id: number) => void;
  handleOnClickNextPage: (tagName: string) => void;
  tagName: string;
};
