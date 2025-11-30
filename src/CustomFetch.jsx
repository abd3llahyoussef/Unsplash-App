import axios from "axios";

const ACCESS_KEY = import.meta.env.VITE_ACCESS_KEY;

export const fetchImages = async (query) => {
  if (!ACCESS_KEY) {
    throw new Error('Missing VITE_ACCESS_KEY environment variable');
  }

  const response = await axios.get(
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
      query
    )}&client_id=${ACCESS_KEY}`
  );

  return response.data;
};