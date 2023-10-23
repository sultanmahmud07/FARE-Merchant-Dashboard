import { Link } from "react-router-dom";
import BookingCard from "../BookingCard/BookingCard";
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import BASEURL from "../../../../Constants";
import Loader from "../../Shared/Loader/Loader";

const RecentBookings = () => {

        //    <<<<<<<<< Admin Pending Booking Data Recived >>>>>>>>>>
        const { data: bookings = [], refetch, isLoading } = useQuery({
            queryKey: ['bookings'],
            queryFn: async () => {
                const response = await axios.get(`${BASEURL}/partner/partner-bookings`,
                    {
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                            Authorization: "Bearer " + localStorage.getItem("token")
                        }
                    }
                )
                return response?.data;
            }
        })
        
        if (isLoading) {
            return <Loader></Loader>
        }
        console.log(bookings)
    return(
        <>
        {
            isLoading ?
            <>
            <h3 className="text-gray-600 font-bold my-2"> Total Bookings: <span className="text-green-500">{bookings?.recentBookings.length }</span></h3>   
            <div className="grid grid-cols-1 gap-1">
              
            </div>
            </>
            :
            <div>
           <h3 className="text-gray-600 font-bold my-2"> Total Bookings: <span className="text-green-500">{bookings?.recentBookings.length }</span></h3>   
            {bookings?.recentBookings.length > 0
            ?
            <div className="grid grid-cols-1 gap-1">
                {
                    bookings?.recentBookings.map((pending, index) => <BookingCard
                        key={index}
                        index={index}
                        bookingData={pending}
                    ></BookingCard>)
                }
            </div>
            :
            <p className="text-gray-400 font-bold text-center pt-36 bg-white h-screen mt-1 shadow-md rounded-md text-xl">No Booking available!</p>
        }
    </div>
        }
        </>
    )
}
export default RecentBookings;