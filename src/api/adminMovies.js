// {
// 	"slot_time": "3:00 AM",
//     "slot_date":"2025-11-30"
// }
// /admin/create-slot/68a846424781b5c91f2760ad

import axiosBase from "./axios";

export const createMovieSlot = async (id, slotTime, slotDate) => {
  const response = await axiosBase.post(`/api/admin/create-slot/${id}`, {
    slot_time: slotTime,
    slot_date: slotDate,
  });
  return response.data;
};


// /admin/access-movies?skip=20&limit=20

export const getAdminMovies = async (Skip, limit) => {
  const response = await axiosBase.get(
    `/api/admin/access-movies?skip=${Skip}&limit=${limit}`,
    { withCredentials:true },
  );
  return response.data;
};


// /admin/get-slots/68a846424781b5c91f2760ad
export const getMovieSlot = async (id) => {
  const response = await axiosBase.get(
    `/api/admin/get-slots/${id}`,
    { withCredentials: true }
  );
  return response.data;
};




