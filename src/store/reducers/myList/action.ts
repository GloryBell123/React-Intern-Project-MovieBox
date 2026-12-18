import { type MyListItem, type MyListAction, TOGGLE_MY_LIST } from "./type";

export const toggleMyList = (item: MyListItem): MyListAction => ({
  type: TOGGLE_MY_LIST,
  payload: item,
});
