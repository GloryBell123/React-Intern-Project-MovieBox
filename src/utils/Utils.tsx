import { type Result } from "../types/service";

function checkResponse(response: Response) {
  if (!response.ok) {
    throw new Error(`Error Status: ${response.status}`);
  }
  return response;
}

function movieImage(backdrop: string | undefined | unknown) {
  const img = `https://image.tmdb.org/t/p/w500/${backdrop}`;
  return img;
}

function runtimeConvert(runtime: number) {
  const hour = Math.floor(runtime / 60);
  const minute = runtime % 60;
  return `${hour} hour ${minute} minute`;
}

function trailerLink(key: string) {
  const link = `https://www.youtube.com/embed/${key}`;
  return link;
}

function readImageAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string); // "data:image/jpeg;base64,..."
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function appendUniqueMovies(
  prev: Result[] = [],
  next: Result[] = [],
): Result[] {
  const oldRes = new Set(prev.map((m) => m.id));
  const newRes = [...prev];
  for (const item of next) {
    if (!oldRes.has(item.id)) {
      oldRes.add(item.id);
      newRes.push(item);
    }
  }
  return newRes;
}

export {
  checkResponse,
  movieImage,
  runtimeConvert,
  trailerLink,
  readImageAsBase64,
  appendUniqueMovies,
};
