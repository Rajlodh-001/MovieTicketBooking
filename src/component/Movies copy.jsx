import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchMovieUser } from "../store/slice/moviesslice";

const MoviePage = () => {
    const dispatch = useDispatch();
    const { movie, loading, error } = useSelector((state) => state.movies);

    useEffect(() => {
        dispatch(fetchMovieUser(0, 10));
    }, [dispatch]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">Movies</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {movie?.map((item) => (
                    <div key={item._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <img
                            src={item.poster_url}
                            alt={item.title}
                            className="w-full h-64 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-xl font-semibold">{item.title}</h3>
                            <p className="text-gray-600">{item.description}</p>
                            <p className="text-yellow-500 mt-2">Rating: {item.rating}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MoviePage;
