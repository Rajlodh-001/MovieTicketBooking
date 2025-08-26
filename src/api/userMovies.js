
import axiosBase from "./axios";


export const getMovies = async (skip = 0, limit = 30) => {
  const response = await axiosBase.get(`/movie/get-movies?skip=${skip}&limit=${limit}`);
  return response.data;
};


export const getMoviesByDate = async (date) => {
  const response = await axiosBase.post("/movie/get-movies-by-date", {
    date: date,
  });
  return response.data;
};


export const getMovieDetails = async (id) => {
  const response = await axiosBase.get(`/movie/get-movie-details/${id}`);
  return response.data;
};

export const getMovieDates = async () => {
  const response = await axiosBase.get("/movie/get-date");
  return response.data;
};
