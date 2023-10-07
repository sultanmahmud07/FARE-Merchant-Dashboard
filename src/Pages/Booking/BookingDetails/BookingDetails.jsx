import { useParams } from "react-router-dom";
import { BsCheckLg } from 'react-icons/bs';
import visa from "../../../assets/booking-img/visa.png"
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import SingleBookingCard from "./SingleBookingCard/SingleBookingCard";
import BASEURL from "../../../../Constants";
import Loader from "../../Shared/Loader/Loader";

const BookingDetails = () => {
    const { id } = useParams()
      // <<<<<<<<< Booking Details info Data Recived >>>>>>>>>>
  const { data: bookingDetails = [], isLoading } = useQuery({
    queryKey: ['bookingDetails'],
    queryFn: async () => {
      try {
        const response = await axios.get(`${BASEURL}/partner/partner-booking-details/${id}`, {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + localStorage.getItem('token'),
          },
        });
        return response.data;
      } catch (error) {
        console.log( error)
        throw error;
      }
    },
  });
    const order = [
        {
          id: 2
        },
        {
          id: 2
        },
        {
          id: 2
        },
        {
          id: 2
        },
        {
          id: 2
        },
      ]
      if (isLoading) {
        return <Loader></Loader>
      }
      console.log(bookingDetails)
    return (
        <div className="main">
            <div className="bg-white">
                <div className="bookin_details text-gray-600">
                    <div className="p-5  rounded-md shadow-xl my-3">
                        <h2 className="font-bold text-xl">Booking Id: #{id}</h2>
                        <span className="text-sm mb-2 text-gray-400">April 21, 2019, 5:33 PM</span>
                        <div className="flex items-center mt-2 gap-3">
                            <h6 className="font-semibold">Status: </h6><span className="bg-green-100 text-green-600 p-1 text-xs rounded-2xl px-2 font-semibold flex items-center gap-2">Completed <BsCheckLg /></span>
                        </div>
                    </div>
                </div>
            </div>
            {/* <div className="grid grid-cols-1 md:grid-cols-3 bg-white p-4 mt-5 shadow-md rounded-md">
                <div className="ll">
                    <p className=' font-bold text-gray-500'>Prement Address</p>
                    <h4 className='text-xl font-bold my-1'>Antonio Banderas</h4>
                    <p className='text-sm text-gray-500 md:w-2/3 text-start'>4th Floor, House: 04 Road: 15, Block: D Banani, Dhaka-1213 Bangladesh</p>
                    <p className='text-sm text-blue-500 mt-2'><span className="text-gray-400 font-semibold">Email:</span> example@gmail.com</p>
                    <p className='text-sm text-blue-500'><span className="text-gray-400 font-semibold">Phone:</span> +8801889167351</p>
                </div>
                <div className="ll">
                    <p className=' font-bold text-gray-500'>Payment From</p>
                    <h4 className='text-xl font-bold my-1'>Antonio Banderas</h4>
                    <p className='text-sm text-gray-500 md:w-2/3 text-start'>4th Floor, House: 04 Road: 15, Block: D Banani, Dhaka-1213 Bangladesh</p>
                    <p className='text-sm text-blue-500 mt-2'>example@gmail.com</p>
                    <p className='text-sm text-blue-500'>+8801889167351</p>
                </div>
                <div className="ll">
                    <p className=' font-bold text-gray-500'>Payment Method</p>
                    <div className="flex items-center gap-2 mt-3">
                        <img className="w-16" src={visa} alt="" />
                        <div className="info">
                            <p>Sultan Mahmud</p>
                            <p>**** **** **** 9809</p>
                        </div>
                    </div>
                </div>
            </div> */}
            {/* User Booking list container  */}
            <div className="bg-white p-5">
                <div className=" w-full  mt-7 pb-5">
                   <div className="flex flex-col gap-4 mb-3">
                        {
                            order.map((order, i) =>{
                                return(
                                    <SingleBookingCard
                                    key={i}
                                    index={i}
                                    order={order}
                                ></SingleBookingCard>
                                )
                            }
                           
                            )
                        }
                    </div>
                    <div className="caculation w-full flex flex-col items-end justify-end mb-8 mt-5">

                        <div className="flex w-60 justify-end  text-gray-800 font-semibold text-sm py-1 mr-5">
                            <span className='w-1/2 text-end'>Subtotal:</span>
                            <span className='w-1/2 text-end text-gray-700 pr-5'>18,230.00 BDT</span>
                        </div>
                        <div className="flex w-60 justify-end border-b-2 text-gray-800 font-semibold text-sm py-1 mr-5">
                            <span className='w-1/2 text-end'>Tax 8%:</span>
                            <span className='w-1/2 text-end text-gray-700 pr-5'>1458.40 BDT</span>
                        </div>
                        <div className="flex w-60 justify-end border-b-2 text-gray-800 font-semibold text-sm py-1 mr-5">
                            <span className='w-1/2 text-end'>Total: </span>
                            <span className='w-1/2 text-end text-gray-700 pr-5'>19688.40 BDT</span>
                        </div>
                        <div className="flex w-60 justify-end  text-gray-800 font-semibold text-sm py-1 mr-5">
                            <span className='w-1/2 text-end text-bold text-gray-900'>Amount Due:</span>
                            <span className='w-1/2 text-end text-gray-700 pr-5'>19688.40 BDT</span>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}
export default BookingDetails;