import { type CustomMovie } from "../store/reducers/customMovie/type";

export type MovieFormValues = {
  title: string;
  overview: string;
  stars: number;
  image: FileList; // input type="file" ให้ค่าเป็น FileList
  release_date: string;
  runtime: number;
};

export type MovieFormProps = {
  editing?: CustomMovie;
};
