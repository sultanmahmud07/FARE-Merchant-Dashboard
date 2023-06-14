import * as React from "react";
import * as ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import DashboardLayout from "../Layouts/DashboardLayout/DashboardLayout";
import MainSetupPage from "../Pages/PageSetup/MainPage";
import Profile from "../Pages/Profile/profile";
import DashBoard from "../Pages/DashBoard/DashBoard";
import Booking from "../Pages/Booking/Booking";
import Error from "../Pages/Error/Error";
import AllOrder from "../Pages/Booking/AllOrder/AllOrder";
import Pending from "../Pages/Booking/Pending/Pending";
import Cancle from "../Pages/Booking/Cencle/Cancle";
import BookingLayout from "../Layouts/BookingLayout/BookingLayut";
import Categories from "../Pages/Categories/Categories";
import BookingDetails from "../Pages/Booking/BookingDetails/BookingDetails";
import BookingComplete from "../Pages/Booking/Complete/Complete";
import Transaction from "../Pages/Transactions/Transaction";
import Company from "../Pages/Company/Company";
import TransactionLayout from "../Layouts/TransactionLayout/TransactionLayout";
import Transfer from "../Pages/Transactions/Transfer/Transfer";
import Recevied from "../Pages/Transactions/Recevied/Recevied";
import Payment from "../Pages/Transactions/Payment/Payment";
import Withdraw from "../Pages/Transactions/Withdraw/Withdraw";
import Promotion from "../Pages/Promotion/Promotion";
import CompanyLayout from "../Layouts/CompanyLayout/CompanyLayout";
import Information from "../Pages/Company/Information/Information";
import GalleryBanner from "../Pages/Company/Banner/GalleryBanner";
import Facilites from "../Pages/Company/Facilites/Facilites";
import User from "../Pages/Users/User";
// import Support from "../Pages/Support/Support";
import Pertnership from "../Pages/Pertnership/Pertnership";
import MyProperty from "../Pages/MyProperty/MyProperty/MyProperty";
import Invoice from "../Pages/Invoice/Invoice";
import Support from "../Pages/SupportTicketPage/Support";
import PertnershipLayout from "../Layouts/PertnershipLayout/PertnershipLayout";
import CompanyTransaction from "../Pages/Pertnership/Policy/Transaction/Transaction";
import UserDetails from "../Pages/Users/UserDetails/UserDetails";
import SignIn from "../Pages/Shared/Login/SignIn";
import PrivateRoute from "./PrivateRoute/PrivateRoute";

  
  
  const router = createBrowserRouter([
    {
      path: "/",
      element: <DashboardLayout></DashboardLayout>,
      // element: <PrivateRoute><DashboardLayout></DashboardLayout></PrivateRoute>,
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
          path: "/my-property",
          element: <MyProperty></MyProperty>
        },
        {
          path: "/user",
          element: <User></User>
        },
        {
          path: "/user/details/:id",
          element: <UserDetails></UserDetails>
        },
       
        {
          path: "/categories",
          element: <Categories></Categories>
        },
        {
          path: "/invoice/:orderId",
          element: <Invoice></Invoice>
        },
        {
          path: "/promotion",
          element: <Promotion></Promotion>
        },
        {
          path: "/page-setup",
          element: <MainSetupPage></MainSetupPage>
        },
        {
          path: "/ticket",
          element: <Support></Support>
        },
        {
          path: "/booking/:id",
          element: <BookingDetails></BookingDetails>
        },
      ],
    },
    {
      path: "/booking",
          element: <BookingLayout></BookingLayout>,
          children: [
            {
              path: "/booking",
              element: <AllOrder></AllOrder>
            },
            {
              path: "/booking/pending",
              element: <Pending></Pending>
            },
            {
              path: "/booking/cencle",
              element: <Cancle></Cancle>
            },
            {
              path: "/booking/complete",
              element: <BookingComplete></BookingComplete>
            },
            
          ]
    },
    {
      path: "/transaction",
          element:<TransactionLayout></TransactionLayout> ,
          children: [
            {
              path: "/transaction",
              element: <Transaction></Transaction>
            },
            {
              path: "/transaction/all",
              element: <Transaction></Transaction>
            },
            {
              path: "/transaction/Recevied",
              element: <Recevied></Recevied>
            },
            {
              path: "/transaction/Transfer",
              element:<Transfer></Transfer>
            },
            {
              path: "/transaction/Payment",
              element: <Payment></Payment>
            },
            {
              path: "/transaction/Withdraw",
              element: <Withdraw></Withdraw>
            },
            
          ]
    },
    {
      path: "/company",
          element: <CompanyLayout></CompanyLayout> ,
          children: [
            {
              path: "/company",
              element: <Information></Information>
            },
            {
              path: "/company/banner",
              element: <GalleryBanner></GalleryBanner>
            },
            {
              path: "/company/facility",
              element: <Facilites></Facilites>
            },
          ]
    },
    {
      path: "/pertner",
          element:<PertnershipLayout></PertnershipLayout> ,
          children: [
            {
              path: "/pertner",
              element: <Pertnership></Pertnership>
            },
            {
              path: "/pertner/transaction",
              element: <CompanyTransaction></CompanyTransaction>
            },
            
          ]
    },
    
    {
      path: "/login",
      element: <SignIn></SignIn>
    },
  ]);
  
  export default router;