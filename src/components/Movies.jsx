import React, { useEffect } from 'react'
import { useDispatch, useSelector } from "react-redux";

const Movies = () => {

    const dispatch = useDispatch();
    const { movies, loading, error } = useSelector((state) => state.users);


    useEffect(() => {
        // dispatch(fetchMovieUser(10, 10))

    }, [])
    return (
        <main>
            <div>
                <ul></ul>
            </div>
        </main>
    )
}

export default Movies