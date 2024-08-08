import { Link } from "react-router-dom";
import BookingCard from "../BookingCard/BookingCard";
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import BASEURL from "../../../../Constants";
import Loader from "../../Shared/Loader/Loader";
import toast from "react-hot-toast";


const CheckIn = () => {
    const hotelId = localStorage.getItem("hotel_g_id")
        //    <<<<<<<<< Admin Pending Booking Data Recived >>>>>>>>>>
        const { data: bookings = [], refetch, isLoading } = useQuery({
            queryKey: ['bookings'],
            queryFn: async () => {
                const response = await axios.get(`${BASEURL}/partner/booking/hotel/${hotelId}/checked`,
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
        const handleChckOutBooking = async (bookingData) => {
            const data = {
                bookingStatus: "completed"
            }
            try {
                const response = await axios.patch(`${BASEURL}/partner/booking-update/${bookingData?.bookingId}`, data,
                    {
                        headers: {
                            Authorization:  localStorage.getItem("token")
                        }
                    }
                )
                refetch()
                toast.success(`${response.data.message}`)
                console.log(response.data)
                return response.data;
            }
            catch (error) {
                toast.error(`${error.response.data.message}`);
                console.log(error.response.data)
                throw new Error(error.response.data);
            }
        }

        if (isLoading) {
            return <Loader></Loader>
        }
        // console.log(bookings)
    return(
        <div>
                       <h3 className="text-gray-600 font-bold my-2"> Total Bookings: <span className="text-green-500">{bookings?.data?.length }</span></h3>   

        {bookings?.data?.length > 0
            ?
            <div className="grid grid-cols-1 gap-1 ">
                {
                    bookings?.data?.map((pending, index) => <BookingCard
                        key={index}
                        index={index}
                        bookingData={pending}
                        actionFuntion={handleChckOutBooking}
                    ></BookingCard>)
                }
            </div>
            :
            <p className="text-gray-400 font-bold text-center pt-36 bg-white h-screen mt-1 shadow-md rounded-md text-xl">No Booking available!</p>
        }
    </div>
    )
}
export default CheckIn;