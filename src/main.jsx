import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import store  from "./store/store.js";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import ErrorBoundary from "./components/ErrorBoundry.jsx";
import { Suspense } from "react";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>


    <Provider store={store}>
      {/* <ErrorBoundary> */}
        <Suspense fallback={<div>Loading App...</div>}>

          <App />
        </Suspense>
      {/* </ErrorBoundary> */}
    </Provider>

  </BrowserRouter>
);
