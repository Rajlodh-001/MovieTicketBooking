import { configureStore } from "@reduxjs/toolkit";


import userReducer from "./slice/userSlice";
import registerReducer from "./slice/registerSlice";
// import moviesReducer from "./slice/movieSlice";
// import movieByDateReducer from "./slice/userMovies/movieByDate";
import movieDetailsReducer from "./slice/userMovies/movieDetailSlice";
// import movieDatesReducer from "./slice/movieDatesSlice";
import adminMovieSlice from "./slice/adminMovieSlice";
import movieSlotsReducer from "./slice/adminSlotSlice";

const store = configureStore({
  reducer: {
    users: userReducer,
    register: registerReducer,
    // movies: moviesReducer,
    // movieByDate: movieByDateReducer,
    movieDetails: movieDetailsReducer,
    // movieDates: movieDatesReducer,
    adminMovies: adminMovieSlice,
    movieSlots: movieSlotsReducer,
  },
});

export default store;



