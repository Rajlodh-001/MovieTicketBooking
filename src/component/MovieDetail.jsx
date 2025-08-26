import React, { useEffect } from 'react'
import { getMovieDetails } from '../api/userMovies';
import { useParams } from 'react-router-dom';
export const MovieDetail = () => {
    const [data, setData] = useState();
    const id = useParams();

    const getData = async (id) => {
        try {
            const response = await getMovieDetails(id);
            // console.log(response)
            console.log(response)
            setData(response?.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
        // getData(68a84616d3e56f6ab46a5749);
    })



    return (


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


                        <button className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition disabled:opacity-50" onClick={() => schedulemovie(item._id)}>schedule Movie </button>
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

}
