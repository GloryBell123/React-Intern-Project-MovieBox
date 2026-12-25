import { Link } from "react-router";

export default function FailLoading() {
  return (
    <div className="flex flex-col p-7 items-center gap-5 ">
      <div className="flex items-center justify-center bg-[#391718] text-[45px] text-red-500 font-bold w-30 h-30 rounded-full mt-30">
        !
      </div>
      <div className="flex flex-col text-[27px] font-bold items-center text-white">
        ไม่มีลิงก์นี้
        <div className="text-[20px] font-semibold text-[#5d6169] mt-1 text-center">
          ลิงก์ไม่ถูกต้อง
        </div>
      </div>
      <div className="flex items-center justify-center bg-red-500 text-[20px] text-white font-bold rounded-3xl px-10 py-2">
        <Link to="/">กลับหน้าหลัก</Link>
      </div>
    </div>
  );
}
