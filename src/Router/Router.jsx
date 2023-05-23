import * as React from "react";
import * as ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import DashboardLayout from "../Layouts/DashboardLayout/DashboardLayout";
import Categories from "../Pages/Categories/categories";
import MainSetupPage from "../Pages/PageSetup/MainPage";
import Profile from "../Pages/Profile/profile";
import DashBoard from "../Pages/DashBoard/DashBoard";
import Booking from "../Pages/Booking/Booking";
import Error from "../Pages/Error/Error";

  
  
  const router = createBrowserRouter([
    {
      path: "/",
      element: <DashboardLayout></DashboardLayout>,
      errorElement: <Error></Error>,
      children: [
        {
          path: "/",
          element: <DashBoard></DashBoard>
        },
        {
          path: "/profile",
          element: <Profile></Profile>
        },
        {
          path: "/booking",
          element: <Booking></Booking>
        },
        {
          path: "/categories",
          element: <Categories></Categories>
        },
        {
          path: "/page-setup",
          element: <MainSetupPage></MainSetupPage>
        },
      ],
    },
    {
      path: "home",
      element: <h1>Home</h1>
    }
  ]);
  
  export default router;