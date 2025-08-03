<<<<<<< HEAD
import { StrictMode } from "react";
=======
>>>>>>> 6a0858c (first commit)
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
<<<<<<< HEAD
import AdminContextProvider from "./context/AdminContext.jsx";
import DoctorContextProvider from "./context/DoctorContext.jsx";
import AppContextProvider from "./context/AppContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AdminContextProvider>
      <DoctorContextProvider>
        <AppContextProvider>
          <App />
        </AppContextProvider>
      </DoctorContextProvider>
    </AdminContextProvider>
  </BrowserRouter>
=======
import AppContextProvider from "./context/AppContext.jsx";
// import { StrictMode } from "react";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <BrowserRouter>
    <AppContextProvider>
      <App />
    </AppContextProvider>
  </BrowserRouter>
  //</StrictMode>
>>>>>>> 6a0858c (first commit)
);
