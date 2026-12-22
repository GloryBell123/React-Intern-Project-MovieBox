import { AddMovieViewModel } from "./AddMovieViewModel";
import { type MovieFormProps } from "../../types/AddMovieViewModel";

const fieldClass =
  "mt-2 w-full rounded-lg border border-[#2c2c2c] bg-[#1f1f1f] px-4 py-3 text-sm text-white placeholder-[#737373] transition-colors focus:border-[#4a4a4a] focus:outline-none";

export function AddMovieView({ editing }: MovieFormProps) {
  const { register, errors, isSubmitting, onSubmit } = AddMovieViewModel({
    editing,
  });

  return (
    <div className="min-h-screen bg-[#111111] py-8">
      <form
        onSubmit={onSubmit}
        className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-6 text-white"
      >
        <div className="text-[25px] font-bold tracking-tight">
          {editing ? "แก้ไขหนัง" : "เพิ่มหนัง"}
        </div>

        <label className="flex flex-col text-sm font-semibold text-white">
          <span>ชื่อหนัง *</span>
          <input
            {...register("title", { required: "กรุณากรอกชื่อหนัง" })}
            className={fieldClass}
            placeholder="เช่น หนังสั้นของฉัน"
          />
          {errors.title && (
            <p className="mt-1.5 text-xs font-normal text-red-400">
              {errors.title.message}
            </p>
          )}
        </label>

        <label className="flex flex-col text-sm font-semibold text-white">
          <span>รายละเอียด</span>
          <textarea
            rows={4}
            {...register("overview")}
            className={`${fieldClass} min-h-30 resize-y`}
            placeholder="เรื่องย่อของหนัง"
          />
        </label>

        <label className="flex flex-col text-sm font-semibold text-white">
          <span>ดาว (1–10)</span>
          <input
            type="number"
            min={1}
            max={10}
            placeholder="4"
            {...register("stars", {
              valueAsNumber: true,
              min: { value: 1, message: "ดาวต้องอย่างน้อย 1" },
              max: { value: 10, message: "ดาวต้องไม่เกิน 10" },
            })}
            className={fieldClass}
          />
          {errors.stars && (
            <p className="mt-1.5 text-xs font-normal text-red-400">
              {errors.stars.message}
            </p>
          )}
        </label>

        <label className="flex flex-col text-sm font-semibold text-white">
          <span>วันที่ฉาย</span>
          <input
            type="date"
            {...register("release_date", { required: "กรุณากรอกวันที่ฉาย" })}
            className={fieldClass}
            placeholder="วันที่หนังฉาย"
          />
          {errors.release_date && (
            <p className="mt-1.5 text-xs font-normal text-red-400">
              {errors.release_date.message}
            </p>
          )}
        </label>

        <label className="flex flex-col text-sm font-semibold text-white">
          <span>ความยาวหนัง (นาที)</span>
          <input
            type="number"
            {...register("runtime", {
              required: "กรุณากรอกความยาวหนังเป็นนาที",
            })}
            className={fieldClass}
            placeholder="ความยาวหนังเป็นนาที"
          />
          {errors.runtime && (
            <p className="mt-1.5 text-xs font-normal text-red-400">
              {errors.runtime.message}
            </p>
          )}
        </label>

        <label className="flex flex-col text-sm font-semibold text-white">
          <span>รูปหน้าปก</span>
          <input
            type="file"
            accept="image/*"
            {...register("image")}
            className="mt-2 w-full cursor-pointer rounded-lg border border-[#2c2c2c] bg-[#1f1f1f] px-3 py-2.5 text-sm text-[#a3a3a3] transition-colors file:mr-4 file:cursor-pointer file:rounded-md file:border file:border-[#3a3a3a] file:bg-[#2a2a2a] file:px-3.5 file:py-1.5 file:text-sm file:font-medium file:text-white hover:file:bg-[#343434] focus:outline-none"
          />
        </label>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-[#e3262f] px-10 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c81e26] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "กำลังบันทึก..." : "บันทึก"}
          </button>
        </div>
      </form>
    </div>
  );
}
