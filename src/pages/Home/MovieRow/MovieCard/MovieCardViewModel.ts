import { useRef } from "react";
import { type MovieRowProps } from "../../../../types/MovieCardView";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../store/rootReducer";

export function MovieCardViewModel({
  handleOnClickNextPage,
  tagName,
}: MovieRowProps) {
  const overflowRef = useRef<HTMLDivElement>(null);

  const myListItems = useSelector(
    (state: RootState) => state.myListReducer.items,
  );

  const isInMyListFnc = (id: number) => {
    return myListItems.some((movie) => movie.id === id);
  };

  const handlePrevClick = () => {
    const element = overflowRef.current;
    if (!element) return;

    element.scrollTo({
      left: 0,
      behavior: "smooth",
    });
  };

  const handleNextClick = () => {
    handleOnClickNextPage(tagName);

    const element = overflowRef.current;
    if (!element) return;

    element.scrollTo({
      left: element.scrollWidth,
      behavior: "smooth",
    });
    setTimeout(function () {
      element.scrollTo({
        left: element.scrollWidth,
        behavior: "smooth",
      });
    }, 1500);
  };

  return {
    overflowRef,
    handlePrevClick,
    handleNextClick,
    isInMyListFnc,
  };
}
