import { Link } from "react-router-dom";
import BookingCard from "../BookingCard/BookingCard";
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import BASEURL from "../../../../Constants";
import Loader from "../../Shared/Loader/Loader";
import toast from "react-hot-toast";


const CheckIn = () => {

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
        const handleChckOutBooking = async (bookingData) => {
            const data = {
                booking_status: 4
            }
            try {
                const response = await axios.put(`${BASEURL}/partner/partner-bookings-update/${bookingData?.booking_id}`, data,
                    {
                        headers: {
                            Authorization: "Bearer " + localStorage.getItem("token")
                        }
                    }
                )
                refetch()
                toast.success(`${response.data.msg}`)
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
        console.log(bookings)
    return(
        <div>
                       <h3 className="text-gray-600 font-bold my-2"> Total Bookings: <span className="text-green-500">{bookings?.checkinBookings.length }</span></h3>   

        {bookings?.checkinBookings.length > 0
            ?
            <div className="grid grid-cols-1 gap-1 ">
                {
                    bookings?.checkinBookings.map((pending, index) => <BookingCard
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