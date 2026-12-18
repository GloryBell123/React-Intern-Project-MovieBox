export const TOGGLE_MY_LIST = "TOGGLE_MY_LIST";

export type MyListItem = {
  id: number | string;
  title: string;
  image: string;
  vote_average: number;
  release_date: string;
  rating: number;
  overview: string;
  isCustom: boolean;

};

export type MyListState = { items: MyListItem[] };
export type MyListAction = { type: typeof TOGGLE_MY_LIST; payload: MyListItem };
