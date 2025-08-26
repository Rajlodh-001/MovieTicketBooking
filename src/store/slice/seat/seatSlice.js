// src/store/slice/seatSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { getSeatsApi } from "../../api/booking";

const seatSlice = createSlice({
  name: "seats",
  initialState: {
    seats: [],
    loading: false,
    error: null,
  },
  reducers: {
    fetchSeatsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchSeatsSuccess: (state, action) => {
      state.loading = false;
      state.seats = action.payload;
    },
    fetchSeatsError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearSeats: (state) => {
      state.seats = [];
      state.error = null;
    },
  },
});

export const {
  fetchSeatsStart,
  fetchSeatsSuccess,
  fetchSeatsError,
  clearSeats,
} = seatSlice.actions;

export const fetchSeats = (slotId) => async (dispatch) => {
  try {
    dispatch(fetchSeatsStart());
    const response = await getSeatsApi(slotId);
    dispatch(fetchSeatsSuccess(response));
  } catch (err) {
    dispatch(fetchSeatsError(err?.response?.data?.message || "Failed to fetch seats"));
  }
};

export default seatSlice.reducer;


// const dispatch = useDispatch();
// const { seats, loading, error } = useSelector((state) => state.seats);

// useEffect(() => {
//   dispatch(fetchSeats("68a84616d3e56f6ab46a5749"));
// }, [dispatch]);