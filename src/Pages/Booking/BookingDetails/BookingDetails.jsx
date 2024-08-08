import { useParams } from "react-router-dom";
import { BsCheckLg } from 'react-icons/bs';
import visa from "../../../assets/booking-img/visa.png"
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import SingleBookingCard from "./SingleBookingCard/SingleBookingCard";
import BASEURL from "../../../../Constants";
import Loader from "../../Shared/Loader/Loader";
import moment from 'moment';

const BookingDetails = () => {
  const { id } = useParams()
  // <<<<<<<<< Booking Details info Data Recived >>>>>>>>>>
  const { data: bookingDetails = [], isLoading } = useQuery({
    queryKey: ['bookingDetails'],
    queryFn: async () => {
      try {
        const response = await axios.get(`${BASEURL}/partner/booking-details/${id}`, {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: localStorage.getItem('token'),
          },
        });
        return response.data;
      } catch (error) {
        console.log(error)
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
  ]
  if (isLoading) {
    return <Loader></Loader>
  }
  // console.log(bookingDetails?.data?.booking?.createdAt)
  return (
    <div className="main">
      <div className="bg-white">
        <div className="bookin_details text-gray-600">
          <div className="p-5  rounded-md shadow-xl my-3">
            <h2 className="font-bold text-xl">Booking Id: #{id}</h2>
            <span className="text-sm mb-2 text-gray-400">{moment(bookingDetails?.data?.booking?.createdAt).format('MMMM DD, YYYY, h:mm A')}</span>
            <div className="flex items-center mt-2 gap-3">
              <h6 className="font-semibold">Status: </h6><span className="bg-green-100 text-green-600 p-1 text-xs rounded-2xl px-2 font-semibold flex items-center gap-2">{bookingDetails?.data?.booking?.bookingStatus} <BsCheckLg /></span>
            </div>
          </div>
        </div>
      </div>
      <div className='flex flex-col gap-5'>
            <div className="bg-white shadow-md rounded  p-4 text-sm text-[#204F5E]">
                <div className=" grid grid-cols-6">
                    <div className="col-span-2">
                        <div className="flex flex-col gap-1 ">
                            <h4 className=' font-semibold  flex items-center gap-4'><span className='text-[#A6A6A6] uppercase'>Hotel name:</span> <span className='text-[##204F5E] capitalize'>{bookingDetails?.data?.booking?.BookedRoomdata?.hotelId}</span></h4>
                            <span>Booking Details: {bookingDetails?.data?.booking?.bookingId}</span>
                            <p>Payment Status : <span className="uppercase font-bold">{bookingDetails?.data?.booking?.paymentStatus}</span></p>
                        </div>
                    </div>
                    <div className="col-span-4 grid grid-cols-3">
                        <div className="flex flex-col gap-1 ">
                            <p className='text-[#A6A6A6] font-semibold uppercase'>Availability</p>
                            <span>Check In: {bookingDetails?.data?.booking?.check_in_date}</span>
                            <span>Check Out: {bookingDetails?.data?.booking?.check_out_date}</span>
                        </div>
                        <div className="flex flex-col gap-1 ">
                            <p className='text-[#A6A6A6] font-semibold uppercase'>Primary contact</p>
                            <span>{bookingDetails?.data?.booking?.primaryContact?.name}</span>
                        </div>
                        <div className="flex flex-col gap-1 ">
                            <p className='text-[#A6A6A6] font-semibold uppercase'>contact number</p>
                            <span>{bookingDetails?.data?.booking?.primaryContact?.number}</span>
                        </div>
                    </div>
                </div>
                {/* <div className="flex items-center justify-between my-3">
                    <div className="flex items-center gap-3 ">
                        <p className='text-[#A6A6A6] font-semibold uppercase'>status</p>
                        {
                            bookingDetails?.data?.booking?.paymentStatus == "canceled" &&
                            <button type="button" className='btn btn-xs  bg-white hover:bg-white border-2 border-red-600 text-red-600 capitalize'>{bookingDetails?.data?.booking?.paymentStatus}</button>
                        }
                        {
                            bookingDetails?.data?.booking?.paymentStatus == "paid" &&
                            <button type="button" className='btn btn-xs  bg-green-600 hover:bg-green-600 border-2 px-5 border-green-600 text-white capitalize'>{bookingDetails?.data?.booking?.paymentStatus}</button>
                        }
                        {
                            bookingDetails?.data?.booking?.paymentStatus == "unpaid" &&
                            <>
                                <button type="button" className='btn btn-xs cursor-wait bg-red-600 hover:bg-red-700 text-white'>Unpaid</button>
                                <Link href={paymentUrl}>
                                    <button type="button" className='btn btn-xs btn-success text-white'>Pay Now</button>
                                </Link>
                                <label
                                    onClick={() => setCancelBooking(bookingDetails?.data)}
                                    htmlFor="confirmation-modal"
                                    className='btn btn-xs border border-black text-black bg-none'
                                >
                                    Cancel
                                </label>
                                <button onClick={() => handleBookingCancel()} type="button" className='btn btn-xs border border-black text-black bg-none'>Cancel</button>
                            </>
                        }

                    </div>
                    <div className="time">
                        <p className='mr-5'>{format('2016-06-12', 'en_US')}</p>
                    </div>
                </div> */}
            </div>
            <div className="bg-white shadow-md rounded  p-4 text-sm text-[#204F5E]">
                <div className="b_top_item grid grid-cols-6 font-bold text-md p-2 capitalize bg-green-100">
                    <div className="col-span-4 grid grid-cols-10">
                        <div className="col-span-4">
                            <h5>{bookingDetails?.data?.hotelName}</h5>
                        </div>
                        <div className="col-span-2">
                            <p>Adult  </p>
                        </div>
                        <div className="col-span-2">
                            <p>Child </p>
                        </div>
                        <div className="col-span-2">
                            <p>Quantity</p>
                        </div>
                    </div>
                    <div className="col-span-2">
                        <p className='text-center'>Room Summary</p>
                    </div>
                </div>
                <div className="ll mt-4  px-2">
                    {/* items  */}
                    {
                        bookingDetails?.data?.booking?.BookedRoomdata?.roomData?.map((item, i) => {
                            return (
                                <div key={i} className="b_top_item grid grid-cols-6">
                                    <div className="col-span-4 grid grid-cols-10">
                                        <div className="col-span-4">
                                            <h5>{item?.roomName}</h5>
                                        </div>
                                        <div className="col-span-2">
                                            <p>Adult {item?.totalAdult} </p>
                                        </div>
                                        <div className="col-span-2">
                                            <p>Child {item?.totalChild}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p> {item?.totalRoom} Room{item?.totalRoom > 1 && "s"}</p>
                                        </div>
                                    </div>
                                    <div className="col-span-2">
                                        <div className=" flex flex-col gap-3 pb-3">
                                            <p className='grid grid-cols-2 gap-2'>
                                                <span>Room Fee</span>
                                                <span>BDT {item?.roomPrice} X ({item?.totalDays} days)</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    }
                    <div className="b_top_item grid grid-cols-6">
                        <div className="col-span-4">

                        </div>
                        <div className="col-span-2">
                            <p className='grid grid-cols-2 gap-2 border-b pb-2'>
                                <span>Extra Service included</span>
                                {/* <span>BDT 0</span> */}
                            </p>
                            <p className='grid grid-cols-2 gap-2 text-black my-2 font-bold'>
                                <span>Total Cost</span>
                                <span>BDT {bookingDetails?.data?.booking?.totalPrice}</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* {
                cancelBooking && <ConfirmationModal
                    title={`Are you sure you want to cancel?`}
                    message={`If you cancel this booking. It cannot be undo`}
                    closeModal={cencelModal}
                    successAction={handleBookingCancel}
                    successButton={`Confirm`}
                    modalData={cancelBooking}
                ></ConfirmationModal>
            } */}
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
      {/* <div className="bg-white p-5">
        <div className=" w-full  mt-7 pb-5">
          <div className="flex flex-col gap-4 mb-3">
            {
              order.map((order, i) => {
                return (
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
      </div> */}
    </div>
  )
}
export default BookingDetails;