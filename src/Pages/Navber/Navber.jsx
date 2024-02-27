
import { Link } from "react-router-dom";
import logo from "../../assets/Logo/logo.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom/dist";
import BASEURL from "../../../Constants";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";


const Navber = () => {
    const [authenticated, setAuthenticated] = useState("")
    // const { user } = useContext(AuthContext)
    const token = localStorage.getItem("token")
    const id = localStorage.getItem("user_id")
    const navigate = useNavigate()

    const handleSignOut = async () => {
        // const res = await axios.post(`${BASEURL}/partner/partner-logout`,
        //     {}, // here is supposed to be `data`
        //     {
        //         headers: {
        //             Accept: 'application/json',
        //             'Content-Type': 'application/json',
        //             Authorization:  localStorage.getItem("token")
        //         }
        //     })
        localStorage.removeItem('user_id')
        localStorage.removeItem('hotelId')
        localStorage.removeItem('admin_id')
        localStorage.removeItem('hotel_slag')
        localStorage.removeItem('name')
        localStorage.removeItem('token')
        // toast.success("Success")
        navigate('/')
    }

  // <<<<<<<<< Profile info Data Recived >>>>>>>>>>
  const { data: profileData = [], refetch, isLoading, error } = useQuery({
    queryKey: ['profileData'],
    queryFn: async () => {
      try {
        const response = await axios.get(`${BASEURL}/partner/profile/${id}`, {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: localStorage.getItem('token'),
          },
        });
        return response.data;
      } catch (error) {
        setAuthenticated(error?.response?.data?.message)
        console.log("Respons:", error?.response?.data?.message)
        throw error;
      }
    },
  });

//   Check Authentication 
  if (authenticated === 'Unauthenticated.') {
    localStorage.clear();
    navigate('/')
    console.log("LogOut")
    toast.success("Unauthenticated. Please login again!")
    setAuthenticated("")
  }
// console.log("Respons:", profileData)
    return (
        <div className="shadow-sm fixed top-0 left-0 right-0 navber_main_bg">
            <div className="flex items-center justify-between text-center w-11/12 mx-auto navber_main_bg">
                <div className="">
                    <Link to="/"><img src={logo} className=" w-24" alt="" /></Link>
                </div>
                <div className="form-control">
                    <input type="text" placeholder="Search" className="input input-sm shadow" />
                </div>
                <div className="">
                    <div className="dropdown dropdown-end">
                     

                        <button className="btn btn-ghost btn-circle">
                            <div className="indicator">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                                <span className="badge badge-xs badge-primary indicator-item"></span>
                            </div>
                        </button>
                    </div>
                    <div className="dropdown dropdown-end">
                        <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                            <div className="w-10 rounded-full">
                                {isLoading ? <img src="https://img.freepik.com/free-icon/user_318-159711.jpg" /> : <> {
                                    profileData?.data?.image ?  <img src={profileData?.data?.image} /> : <img src="https://img.freepik.com/free-icon/user_318-159711.jpg" />
                                }</> }
                               

                              </div>
                        </label>
                        <ul tabIndex={0} className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
                            <li>
                                <Link to="/profile" className="justify-between items-center">
                                    Profile
                                    {
                                       profileData?.data?.name ?  <span className="bg-green-200 capitalize px-2 rounded-3xl text-xs">{profileData?.data?.name}</span> :  <span className="bg-green-200 capitalize px-2 rounded-3xl text-xs">your name</span>
                                    }
                                    
                                </Link>
                            </li>
                            <li><Link to="/company">My Property</Link></li>
                            <li><Link to="/categories">Manage Room</Link></li>
                            {
                                token ? <li onClick={handleSignOut}><Link>Logout</Link></li> : <li><Link to="/login">Sign In</Link></li>
                            }

                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Navber;