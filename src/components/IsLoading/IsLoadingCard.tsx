const Container = () => {
  return (
    <div className="group flex flex-col transition-scale duration-200 relative shrink-0 w-40 sm:w-80">
      <div className="bg-[#efece7] py-25 rounded-lg"></div>
    </div>
  );
};

export default function IsLoadingCard() {
  return (
    <div className="flex flex-col gap-5 mt-5">
      <div>
        <div className="scroll-mt-20 ml-3 bg-[#efece7] py-5 rounded-lg w-50 animate-pulse"></div>
        <div
          className="flex flex-row w-full max-w-full gap-5 overflow-x-auto p-3 snap-x
                    scrollbar-thumb-[#9f9f9f] scrollbar-track-[#2c2c2c] animate-pulse"
        >
          <Container /> <Container /> <Container /> <Container />
        </div>
      </div>

      <div>
        <div className="scroll-mt-20 ml-3 bg-[#efece7] py-5 rounded-lg w-50 animate-pulse"></div>
        <div
          className="flex flex-row w-full max-w-full gap-5 overflow-x-auto p-3 snap-x
                    scrollbar-thumb-[#9f9f9f] scrollbar-track-[#2c2c2c] animate-pulse"
        >
          <Container /> <Container /> <Container /> <Container />
        </div>
      </div>
    </div>
  );
}
