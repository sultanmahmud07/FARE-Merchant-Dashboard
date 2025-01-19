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
import User from "../Pages/Users/User";
// import Support from "../Pages/Support/Support";
import Pertnership from "../Pages/Pertnership/Pertnership";
import MyProperty from "../Pages/MyProperty/MyProperty/MyProperty";
import Invoice from "../Pages/Invoice/Invoice";
import Support from "../Pages/SupportTicketPage/Support";
import PertnershipLayout from "../Layouts/PertnershipLayout/PertnershipLayout";
// import CompanyTransaction from "../Pages/Pertnership/Policy/Transaction/Transaction";
import UserDetails from "../Pages/Users/UserDetails/UserDetails";
import SignIn from "../Pages/Shared/Login/SignIn";
import PrivateRoute from "./PrivateRoute/PrivateRoute";
import Policy from "../Pages/Pertnership/Policy/Policy";
import Agreement from "../Pages/Pertnership/Agreement/Agreement";
import PropertyPolicy from "../Pages/Company/PropertyPolicy/PropertyPolicy";
import UserBookings from "../Pages/Users/UserBookings/UserBookings";
import UserTransactions from "../Pages/Users/UserTransactions/UserTransactions";
import Blogs from "../Pages/Blogs/Blogs";
import Discount from "../Pages/Discount/Discount";
import RecentBookings from "../Pages/Booking/RecentBooking/RecentBooking";
import Paid from "../Pages/Booking/Confirme/Confirme";
import BlogsDetailsPage from "../Pages/Blogs/BlogDetaile/BlogDetaile";
import PropertyRoomFacilities from "../Pages/Company/RoomFacilites/RoomFacilities";
import FacilitesForHotel from "../Pages/Company/HotelFacilites/HotelFacilites";
import Confirmed from "../Pages/Booking/Confirme/Confirme";
import CheckIn from "../Pages/Booking/CheckIn/CheckIn";
import WhatsNearby from "../Pages/Company/WhatsNearby/WhatsNearby";
import PropertyAccessibility from "../Pages/Company/Accessibility/Accessibility";
import PropertyNewPolicy from "../Pages/Company/PropertyPolicy/PropertyNewPolicy";
import ImportentDocument from "../Pages/Company/ImportentDocument/ImportentDocument";
import HotelFAQ from "../Pages/Company/HotelFAQ/HotelFAQ";
import RoomPolicyAddGlobal from "../Pages/Company/RoomPolicy/RoomPolicyGlobal";
import Coupon from "../Pages/Coupon/Coupon";
import CouponDetails from "../Pages/Coupon/CouponDetails/CouponDetails";
import EditCoupon from "../Pages/Coupon/EditCoupon/EditCoupon";

  
  
  const router = createBrowserRouter([
    {
      path: "/",
      // element: <DashboardLayout></DashboardLayout>,
      element: <PrivateRoute><DashboardLayout></DashboardLayout></PrivateRoute>,
      errorElement: <Error></Error>,
      children: [
        {
          path: "/",
          element: <PrivateRoute><DashBoard></DashBoard></PrivateRoute>
        },
        {
          path: "/profile",
          element: <PrivateRoute><Profile></Profile></PrivateRoute>
        },
        {
          path: "/my-property",
          element: <PrivateRoute><MyProperty></MyProperty></PrivateRoute>
        },
        {
          path: "/user",
          element: <PrivateRoute><User></User></PrivateRoute>
        },
        {
          path: "/user/details/:id",
          element:<PrivateRoute> <UserDetails></UserDetails></PrivateRoute>
        },
        {
          path: "/user/booking/:id",
          element:<PrivateRoute> <UserBookings></UserBookings></PrivateRoute>
        },
        {
          path: "/user/transaction/:id",
          element:<PrivateRoute><UserTransactions></UserTransactions></PrivateRoute>
        },
       
        {
          path: "/categories",
          element: <PrivateRoute><Categories></Categories></PrivateRoute>
        },
        {
          path: "/company/room-policy",
          element: <PrivateRoute><RoomPolicyAddGlobal></RoomPolicyAddGlobal></PrivateRoute>
        },
        {
          path: "/invoice/:transactionId",
          element: <PrivateRoute><Invoice></Invoice></PrivateRoute>
        },
        {
          path: "/promotion",
          element: <PrivateRoute><Promotion></Promotion></PrivateRoute>
        },
        {
          path: "/page-setup",
          element: <PrivateRoute><MainSetupPage></MainSetupPage></PrivateRoute>
        },
        {
          path: "/blog",
          element: <Blogs></Blogs>
        },
        {
          path: "/blog/:slag",
          element: <BlogsDetailsPage></BlogsDetailsPage>
        },
        {
          path: "/coupon",
          element: <Coupon></Coupon>
        },
        {
          path: "/coupon/edit/:id",
          element: <EditCoupon></EditCoupon>
        },
        {
          path: "/coupon/detail/:id",
          element: <CouponDetails></CouponDetails>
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
          element: <PrivateRoute><BookingLayout></BookingLayout></PrivateRoute>,
          children: [
            {
              path: "/booking",
              element: <RecentBookings></RecentBookings>
            },
            {
              path: "/booking/pending",
              element: <Pending></Pending>
            },
            {
              path: "/booking/cancel",
              element: <Cancle></Cancle>
            },
            {
              path: "/booking/confirme",
              element: <Confirmed></Confirmed>
            },
            {
              path: "/booking/complete",
              element: <BookingComplete></BookingComplete>
            },
            {
              path: "/booking/check-in",
              element: <CheckIn></CheckIn>
            },
            {
              path: "/booking/all",
              element: <AllOrder></AllOrder>
            },
            
          ]
    },
    {
      path: "/transaction",
          element:<PrivateRoute><TransactionLayout></TransactionLayout></PrivateRoute> ,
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
          element: <PrivateRoute><CompanyLayout></CompanyLayout></PrivateRoute> ,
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
              path: "/company/hotel-facility",
              element: <FacilitesForHotel></FacilitesForHotel>
            },
            {
              path: "/company/room-facility",
              element: <PropertyRoomFacilities></PropertyRoomFacilities>
            },
            {
              path: "/company/policy",
              element:<PropertyNewPolicy></PropertyNewPolicy>
            },
            {
              path: "/company/accessibility",
              element: <PropertyAccessibility></PropertyAccessibility>
            },
            {
              path: "/company/impotent-info",
              element: <ImportentDocument></ImportentDocument>
            },
            {
              path: "/company/nearby",
              element: <WhatsNearby></WhatsNearby>
            },
            {
              path: "/company/faq",
              element: <HotelFAQ></HotelFAQ>
            },
          ]
    },
    {
      path: "/pertner",
          element:<PrivateRoute><PertnershipLayout></PertnershipLayout></PrivateRoute> ,
          children: [
            {
              path: "/pertner",
              element: <Pertnership></Pertnership>
            },
            {
              path: "/pertner/policy",
              element: <Policy></Policy>
            },
            {
              path: "/pertner/agreement",
              element: <Agreement></Agreement>
            },
            
          ]
    },
    
    {
      path: "/login",
      element: <SignIn></SignIn>
    },
  ]);
  
  export default router;