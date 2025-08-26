import { createSlice } from "@reduxjs/toolkit";
import { getMovieSlot } from "../../api/adminMovies";

const initialState = {
  data: [],
  loading: false,
  error: "",
};

const slotSlice = createSlice({
  name: "slots",
  initialState,
  reducers: {
    fetchSlotsStart: (state) => {
      state.loading = true;
      state.error = "";
    },
    fetchSlotsSuccess: (state, action) => {
      state.loading = false;
      state.data = action.payload;
    },
    fetchSlotsError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearSlots: (state) => {
      state.data = [];
      state.loading = false;
      state.error = "";
    },
  },
});

export const {
  fetchSlotsStart,
  fetchSlotsSuccess,
  fetchSlotsError,
  clearSlots,
} = slotSlice.actions;


export const fetchMovieSlots = (id) => async (dispatch) => {
  try {
    dispatch(fetchSlotsStart());
    const data = await getMovieSlot(id);
    dispatch(fetchSlotsSuccess(data));
  } catch (err) {
    dispatch(
      fetchSlotsError(err?.response?.data?.message || "Failed to fetch slots")
    );
  }
};

export default slotSlice.reducer;
