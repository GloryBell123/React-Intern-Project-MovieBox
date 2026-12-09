function checkResponse(response: Response) {
  if (!response.ok) {
    throw new Error(`Error Status: ${response.status}`);
  }
  return response;
}

function movieImage(backdrop: string) {
  const img = `https://image.tmdb.org/t/p/original/${backdrop}`
  return img
}

export { checkResponse, movieImage };
