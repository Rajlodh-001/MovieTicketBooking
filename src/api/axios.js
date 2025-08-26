import axios from "axios";

const axiosBase = axios.create({
  
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosBase;
