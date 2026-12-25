const Container = () => {
  return (
    <div className="flex items-center justify-between gap-4 w-full px-3 py-3 border-b-3 border-[#262626] animate-pulse">
      <div className="flex items-center gap-6 md:gap-10 min-w-0 flex-1">
        <div className="h-14 w-28 sm:w-32 shrink-0 rounded-md bg-[#2a2a2a]" />
        <div className="h-4 w-40 sm:w-64 rounded bg-[#2a2a2a]" />
        <div className="hidden sm:block h-4 w-24 rounded bg-[#262626]" />
        <div className="hidden md:block h-4 w-14 rounded bg-[#262626]" />
        <div className="hidden md:block h-4 w-14 rounded bg-[#262626]" />
      </div>
      <div className="h-4 w-24 shrink-0 rounded bg-[#262626]" />
    </div>
  );
};

export default function IsLoadingTable() {
  return (
    <div className="flex flex-col mx-4 md:mx-10 gap-5 mt-5">
      <div className="flex flex-wrap justify-between items-center gap-3 animate-pulse">
        <div className="flex items-center gap-3">
          <div className="h-5 w-10 rounded bg-[#262626]" />
          <div className="h-10 w-36 rounded-xl bg-[#262626] outline outline-neutral-700" />
        </div>
        <div className="h-4 w-44 rounded bg-[#262626]" />
      </div>

      <div className="flex items-center gap-6 md:gap-10 w-full px-3 py-3 bg-[#232323] rounded-sm animate-pulse">
        <div className="h-4 w-24 rounded bg-[#333333]" />
        <div className="h-4 w-28 rounded bg-[#333333]" />
        <div className="hidden sm:block h-4 w-20 rounded bg-[#333333]" />
        <div className="hidden md:block h-4 w-16 rounded bg-[#333333]" />
        <div className="hidden md:block h-4 w-16 rounded bg-[#333333]" />
      </div>

      <div className="flex flex-col w-full">
        <Container />
        <Container />
        <Container />
        <Container />
        <Container />
        <Container />
      </div>
    </div>
  );
}
