function checkResponse(response: Response) {
  if (!response.ok) {
    throw new Error(`Error Status: ${response.status}`);
  }
  return response;
}

function movieImage(backdrop: string | undefined | unknown) {
  const img = `https://image.tmdb.org/t/p/w500/${backdrop}`
  return img
}

function runtimeConvert(runtime: number) {
  const hour = Math.floor(runtime / 60);
  const minute = runtime % 60;
  return `${hour} hour ${minute} minute`;
}

function trailerLink(key: string) {
  const link = `https://www.youtube.com/embed/${key}`
  return link
}

export { checkResponse, movieImage, runtimeConvert, trailerLink };
