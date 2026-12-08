function checkResponse(response: Response) {
  if (!response.ok) {
    throw new Error(`Error Status: ${response.status}`);
  }
  return response;
}

export { checkResponse };
