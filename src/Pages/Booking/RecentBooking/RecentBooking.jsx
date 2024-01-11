import { Link } from "react-router-dom";
import BookingCard from "../BookingCard/BookingCard";
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import BASEURL from "../../../../Constants";
import Loader from "../../Shared/Loader/Loader";

const RecentBookings = () => {
    const hotelId = localStorage.getItem("hotelId")
        //    <<<<<<<<< Admin Pending Booking Data Recived >>>>>>>>>>
        const { data: bookings = [], refetch, isLoading } = useQuery({
            queryKey: ['bookings'],
            queryFn: async () => {
                const response = await axios.get(`${BASEURL}/partner/booking/hotel/${hotelId}`,
                    {
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                            Authorization:  localStorage.getItem("token")
                        }
                    }
                )
                return response?.data;
            }
        })
        
        if (isLoading) {
            return <Loader></Loader>
        }
        console.log(bookings.data)
    return(
        <>
        {
            isLoading ?
            <>
            <h3 className="text-gray-600 font-bold my-2"> Total Bookings: <span className="text-green-500">{bookings?.hotelId?.length}</span></h3>   
            <div className="grid grid-cols-1 gap-1">
              
            </div>
            </>
            :
            <div>
           <h3 className="text-gray-600 font-bold my-2"> Total Bookings: <span className="text-green-500">{bookings?.hotelId?.length }</span></h3>   
            {bookings?.data?.length > 0
            ?
            <div className="grid grid-cols-1 gap-1">
                {
                    bookings?.data?.map((booking, index) => <BookingCard
                        key={index}
                        index={index}
                        bookingData={booking}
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