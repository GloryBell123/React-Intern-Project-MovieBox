import { AddMovieViewModel } from './AddMovieViewModel';
import { type MovieFormProps } from '../../types/AddMovieViewModel';

export function AddMovieView({ editing }: MovieFormProps) {
  const { register, errors, isSubmitting, onSubmit } = AddMovieViewModel({ editing });

  return (
    <form onSubmit={onSubmit} className="mx-auto flex max-w-lg flex-col gap-4 p-6 text-white">
      <label>
        ชื่อหนัง *
        <input {...register('title', { required: 'กรุณากรอกชื่อหนัง' })} className='bg-[#1f1f1f]' placeholder='เช่น หนังสั้นของฉัน'/>
        {errors.title && <p className="text-red-400">{errors.title.message}</p>}
      </label>

      <label>
        รายละเอียด
        <textarea {...register('overview')} className='bg-[#1f1f1f]' placeholder='เรื่องย่อของหนัง'/>
      </label>

      <label>
        ดาว (1–10)
        <input
          placeholder='4'
          type="number"
          {...register('stars', {
            valueAsNumber: true,
            min: { value: 1, message: 'ดาวต้องอย่างน้อย 1' },
            max: { value: 10, message: 'ดาวต้องไม่เกิน 10' },
          })}
          className='bg-[#1f1f1f]'
        />
        {errors.stars && <p className="text-red-400">{errors.stars.message}</p>}
      </label>

      <label>
        วันที่ฉาย
        <input {...register('release_date', { required: 'กรุณากรอกวันที่ฉาย' })} className='bg-[#1f1f1f]' placeholder='วันที่หนังฉาย'/>
        {errors.release_date && <p className="text-red-400">{errors.release_date.message}</p>}
      </label>

      <label>
        ความยาวหนัง (นาที)
        <input {...register('runtime', { required: 'กรุณากรอกความยาวหนังเป็นนาที' })} className='bg-[#1f1f1f]' placeholder='ความยาวหนังเป็นนาที'/>
        {errors.runtime && <p className="text-red-400">{errors.runtime.message}</p>}
      </label>

      <label>
        รูปหน้าปก
        <input type="file" accept="image/*" {...register('image')} className='bg-[#1f1f1f]' placeholder='poster.jpg'/>
      </label>

      <button type="submit" disabled={isSubmitting}>บันทึก</button>
    </form>
  );
}