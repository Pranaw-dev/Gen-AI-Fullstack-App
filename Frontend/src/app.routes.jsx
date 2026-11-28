import {createBrowserRouter, Navigate} from "react-router";
import Login from "./features/auth/pages/login.jsx";
import Register from "./features/auth/pages/register.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />
  },
  {
    path: "/login",
    element: <Login/>
  },
  {
    path:"/register",
    element: <Register/>
  },
    {
    // Optional: Add a catch-all route for debugging
    path: "*",
    element: <div>404 - Page Not Found</div>
  }

]);