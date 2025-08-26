
import React, { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Layout from "../component/Layout";

import RequiredAuth from "../utils/RequiredAuth";
import PageNotFound from "../component/PageNotFound";
import Home from "../component/Home";
import Admin from "../component/Admin";
import LandingPage from "../component/LandingPage";
import LoginPage from "../component/LoginPage";
import Movies from "../component/MOvies";
import AdminMovies from "../component/AdminMovies";
import RagistrationPage from "../component/RagistrationPage";
import Unauthorise from "../component/Unauthorise";
import { MovieDetail } from "../component/MovieDetail";

const Loader = () => <p className="text-center mt-10">Loading...</p>;

const AppRoutes = () => {
  const location = useLocation();
  const hideNavbarRoutes = ["/login", "/registration"];
  const showNavbar = !hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      {/* {showNavbar && <Navbar />} */}


      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* public  */}
            <Route index element={<LandingPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="home" element={<Home />} />
            <Route path="registration" element={<RagistrationPage />} />

            {/* protect */}
            <Route element={<RequiredAuth allowedRoles={["user", "admin"]} />}>

              <Route path="usermovies" element={<Movies />} />
              <Route path="moviedetail/:id" element={<MovieDetail/>}/>
            </Route>

            <Route element={<RequiredAuth allowedRoles={["admin"]} />}>
              <Route path="adminmovie" element={<AdminMovies />} />
              <Route path="admin" element={<Admin />} />
            </Route>
            <Route path="unauthorized" element={<Unauthorise />
            } />
            {/*  if not found*/}
            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
};

export default AppRoutes;
