
import axiosBase from "./axios";

export const getSeatsApi = async (slotId) => {
  const response = await axiosBase.get(`/booking/get-seats/${slotId}`, {
    withCredentials: true,
  });
  return response.data;
};


export const bookSeatApi = async (slotId, seatNumbers) => {
  const response = await axiosBase.post("/booking/book-seat", {
    slot_id: slotId,
    seats: JSON.stringify([
      {
        seat_numbers: seatNumbers, 
        package: "silver",        
      },
    ]),
  });
  return response.data;
};