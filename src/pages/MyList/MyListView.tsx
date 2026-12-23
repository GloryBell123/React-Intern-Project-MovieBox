import MyListViewModel from "./MyListViewModel";
import HomeViewModel from "../Home/HomeViewModel";
import MyListCardView from "./MyListCard/MyListCardView";
import CustomCardView from "./CustomItemCard/CustomCardView";

export default function MyListView() {
  const { myListItems, customItems } = MyListViewModel();
  const { handleOnClickMovie } = HomeViewModel();

  return (
    <div className="flex flex-col mx-10 gap-5">
      <div className="flex flex-col">
        <div className="flex flex-row gap-10 items-center">
          <div className="flex text-white font-bold text-[30px]">My List</div>
          <div className="flex text-[#919191] font-semibold text-[22px]">
            {myListItems.length} เรื่อง
          </div>
        </div>
        <MyListCardView
          myListItems={myListItems}
          handleOnClickMovie={handleOnClickMovie}
        />
      </div>

      <div className="flex flex-col">
        <div className="flex flex-row gap-10 items-center">
          <div className="flex text-white font-bold text-[30px]">
            Custom List
          </div>
          <div className="flex text-[#919191] font-semibold text-[22px]">
            {customItems.length} เรื่อง
          </div>
        </div>
        <CustomCardView
          customItems={customItems}
          handleOnClickMovie={handleOnClickMovie}
        />
      </div>
    </div>
  );
}
