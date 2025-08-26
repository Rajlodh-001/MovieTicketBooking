import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import fetchAdminMovies from "../store/slice/adminMovieSlice";
import { getAdminMovies } from "../api/adminMovies";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
const AdminMovies = () => {
  const dispatch = useDispatch();
  // const { data, loading, error } = useSelector((state) => state.data);
  const [data, setData] = useState()

  const [isopen ,setIsOpen]=useState(false);
  const [id,setid]=useState()

  const fs = async () => {
    try {
      const response = await getAdminMovies(10, 10);
      // console.log(response)
      console.log(response)
      setData(response?.data)
    } catch (error) {
      console.log(error)
    }
  }

  const schedulemovie =(id)=>{
    // setIsOpen((open)=>(!open));
    console.log("mv"+isopen)
    // navigate(`/moviedetail/${id}`);
    
  }

  useEffect(() => {
    // dispatch(fetchAdminMovies(0, 10));
    fs()
  }, []);
  

  const handleSlot = ()=>{

  }


  // if (loading) return <div>Loading...</div>;
  // if (error) return <div>Error: {error}</div>;

  return (
    // "_id": "68a846424781b5c91f2760a5",
    //       "title": "Нейробатя",
    //       "movie_id": 1448830,
    //       "poster_url": "https://image.tmdb.org/t/p/w500/bkVNXYyA4yzhVwBn2n7u6mRRKFy.jpg",
    //       "description"

    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Movies</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {data?.map((item) => (
          <div key={item._id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={item.poster_url}
              alt={item.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold ">{item.title}</h3>
              <p className="text-gray-600 truncate">{item.description}</p>
              <p className="text-yellow-500 mt-2">Rating: {item.rating}</p>
            </div>


            <button  className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition disabled:opacity-50" onClick={()=>schedulemovie(item._id)}>schedule Movie </button>
             <NavLink to={`/moviedetail/${item._id}`}>Movie detail</NavLink>
             
             {/* {isopen  &&<div >
              <input type="date" />
              <input type="time" name="" id="" />
            </div> } */}
          </div>
          
        ))}
      </div>
    </div>
  );
};

export default AdminMovies;
