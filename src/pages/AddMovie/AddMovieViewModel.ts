import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import type { AppDispatch } from "../../store";
import { type MovieFormValues } from "../../types/AddMovieViewModel";
import { type MovieFormProps } from "../../types/AddMovieViewModel";
import { addCustomMovie } from "../../store/reducers/customMovie/action";
import { editCustomMovie } from "../../store/reducers/customMovie/action";
import { type CustomMovie } from "../../store/reducers/customMovie/type";
import { readImageAsBase64 } from "../../utils/Utils";
import dayjs from "dayjs";

export function AddMovieViewModel({ editing }: MovieFormProps) {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MovieFormValues>({
    defaultValues: editing
      ? {
          title: editing.title,
          overview: editing.overview,
          stars: editing.vote_average,
          release_date: dayjs(editing.release_date).format("DD/MM/YYYY"),
          runtime: editing.runtime,
        }
      : undefined,
  });

  useEffect(() => {
    if (editing) {
      reset({
        title: editing.title,
        overview: editing.overview,
        stars: editing.vote_average,
        release_date: editing.release_date,
        runtime: editing.runtime,
      });
    }
  }, [editing, reset]);

  const onSubmit = handleSubmit(async (values) => {
    const file = values.image?.[0];
    const image = file ? await readImageAsBase64(file) : (editing?.image ?? "");

    const payload: CustomMovie = {
      id: editing ? editing.id : `custom-${crypto.randomUUID()}`,
      image,
      vote_average: values.stars,
      release_date: values.release_date,
      title: values.title,
      rating: editing ? editing.rating : 0,
      overview: values.overview,
      runtime: values.runtime,
      isCustom: true,
    };

    dispatch(editing ? editCustomMovie(payload) : addCustomMovie(payload));
    navigate("/MyList");
  });

  return { register, errors, isSubmitting, onSubmit };
}
