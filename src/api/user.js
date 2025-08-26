import axiosBase from "./axios";

export const getUserMovies = async (Skip, limit) => {
  const response = await axiosBase.get(
    `/movie/get-movies?skip=${skip}&limit=${limit}`,
    {},
    {
      withCredentials: true,
    }
  );
  return response.data;
};

// /movie/get-movies-by-date

export const getMovieBydate = async (date) => {
  const response = await axiosBase.post(`/movie/get-movies-by-date`, {
    slot_date: date,
  });
  return response.data;
};

// /movie/get-movie-details/68a84616d3e56f6ab46a5749

export const getMovieDetail = async (id) => {
  const response = await axiosBase.get(
    `/movie/get-movie-details/${id}`,
    {},
    {
      withCredentials: true,
    }
  );
  return response.data;
};


// /movie/get-date
export const getMovieDate = async () => {
  const response = await axiosBase.get(
    `/movie/get-date`,
    {},
    {
      withCredentials: true,
    }
  );
  return response.data;
};
