import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import type { AppDispatch } from "../../store";
import { addCustomMovie } from "../../store/reducers/customMovie/action";
import { type CustomMovie } from "../../store/reducers/customMovie/type";
import { readImageAsBase64 } from "../../utils/Utils";

export type MovieFormValues = {
  title: string;
  overview: string;
  stars: number;
  image: FileList; // input type="file" ให้ค่าเป็น FileList
  release_date: string;
  runtime: number
};

export function AddMovieViewModel() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<MovieFormValues>({
    defaultValues: { title: "", overview: "", stars: 1, release_date: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    const file = values.image?.[0];
    const image = file ? await readImageAsBase64(file) : "";

    const payload: CustomMovie = {
        id: `custom-${crypto.randomUUID()}`,
        image,
        vote_average: values.stars,
        release_date: values.release_date,
        title: values.title,
        rating: 0,
        overview: values.overview,
        runtime: values.runtime,
        isCustom: true,
    }
    dispatch(addCustomMovie(payload));
    navigate("/");
  });

  return { register, errors, isSubmitting, onSubmit };
}