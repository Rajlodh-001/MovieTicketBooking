import { createSlice } from "@reduxjs/toolkit";
import axiosBase from "../../api/axios";


const initialState = {
  movie: null,
  loading: false,
  error: "",
};


const MovieDetailsSlice = createSlice({

  name: "MovieDetails",
  initialState,
  reducers: {
    fetchMovieStart: (state) => {
      state.loading = true;
      state.error = "";
      state.movie = null;
    },
    fetchMovieSuccess: (state, action) => {
      state.movie = action.payload;
      state.loading = false;
    },
    fetchMovieError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  fetchMovieStart,
  fetchMovieSuccess,
  fetchMovieError,
} = MovieDetailsSlice.actions;


// 68a84616d3e56f6ab46a5749

export const fetchMovieById = (id) => async (dispatch) => {
  try {
    dispatch(fetchMovieStart());
    const response = await getMOvieById({id});
    dispatch(fetchMovieSuccess(response.data));
  } catch (err) {
    dispatch(
      fetchMovieError(
        err?.response?.data?.message || "Failed to movie"
      )
    );
  }
};

// /movie/get-movies?skip=0&limit=30

export const fetchMovieUser= (skip,limit) => async (dispatch) => {
  try {
    dispatch(fetchMovieStart());
    const response = await getUserMovies({skip,limit});
    dispatch(fetchMovieSuccess(response.data));
  } catch (err) {
    dispatch(
      fetchMovieError(
        err?.response?.data?.message || "Failed to fetch movie"
      )
    );
  }
};

export default MovieDetailsSlice.reducer;
