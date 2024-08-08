import React from 'react'
import { Link } from 'react-router-dom';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';
import { HiOutlineArrowNarrowLeft } from 'react-icons/hi';

const BookingCard = ({ bookingData, index, actionFuntion }) => {
    const { user, user_name, primaryContact, paymentStatus, BookedRoomdata, bookingStatus,  bookingId, totalPrice, check_in_date, check_out_date, orderId, user_image, rooms, room_title, adult, booking_id, checkin, checkout, quantity, total_amount, contact, child, hotel, created_at, status } = bookingData;
    // console.log(paymentStatus)

    // const { user, user_name, bookingStatus, totalPrice, BookedRoomdata, check_in_date, check_out_date, bookingId, user_image, rooms, room_title, adult, booking_id, checkin, checkout, quantity, total_amount, contact, child, hotel, created_at, status } = bookingData;



    return (
        <div className="p-2 grid grid-cols-2 md:grid-cols-5 gap-3 bg-white shadow-md rounded-md relative">
            <span className='absolute left-0 top-0 bg-green-500 text-white font-bold text-xs h-4 w-4 flex justify-center items-center rounded-tl-md'>{index + 1}</span>
            <div className='user-info flex  gap-2'>
                <div className="avatar">
                    <div className="w-12 h-12 rounded-full">
                        {
                            user_image ? <img src={user_image} /> : <img src="https://img.freepik.com/free-icon/user_318-159711.jpg" />
                        }
                    </div>
                </div>
                <div className="flex flex-col flex-wrap  mt-1">
                    <Link to={`/user/details/${bookingId}`}>
                        <p className='inline-block text-gray-600 capitalize text-sm hover:text-blue-500 font-bold'>{primaryContact?.name?.slice(0, 15)}</p>
                    </Link>
                    <span className='text-xs font-semibold'>{primaryContact?.number?.slice(0, 17)}</span>
                </div>
            </div>
            <div className="flex flex-col justify-center">
                <Link to={`/booking/${bookingId}`}><p className='text-gray-600  hover:text-blue-400 font-bold text-sm '>Order Id: <span className=' hover:text-blue-600 '>{bookingId}</span></p></Link>
                <p className='text-sm text-gray-600 font-semibold'>Total Amount: BDT <span>{totalPrice}</span></p>

            </div>
            <div className="flex flex-col justify-center">
                <p className='text-sm font-semibold text-gray-500'>Total room: {BookedRoomdata?.roomData.length}</p>
                <h3 className='text-gray-600 text-sm font-semibold'>{BookedRoomdata?.roomData[0]?.roomName}</h3>

            </div>
            <div className="flex flex-col justify-center gap-1">
                <p className='flex items-center gap-2 text-xs font-semibold mr-1 text-gray-600'>Check In <HiOutlineArrowNarrowRight /> <span className=' '>{check_in_date}</span></p>
                <p className='flex items-center gap-2 text-xs font-semibold mr-1 text-gray-600'>Check Out <HiOutlineArrowNarrowLeft /> <span className=' '>{check_out_date}</span></p>
            </div>
            <div className="flex flex-col justify-center items-center">

                {/* {
                    paymentStatus == "paid" &&
                    <>
                        <span className='text-gray-600 text-sm font-semibold'>Next</span>
                        <span disabled className='text-xs px-3 rounded-full p-[2px] shadow-md w-[90px] flex items-center justify-center transition bg-green-50 border-none text-green-600 font-bold '>{paymentStatus}</span>
                        <button onClick={() => actionFuntion(bookingData)} className='text-xs w-[90px] flex items-center justify-center px-3 rounded-full p-[2px] shadow-md transition bg-blue-400 hover:bg-blue-500 border-none text-white font-bold '>Check In</button>
                    </>
                } */}
                {/* {
                    paymentStatus == "unpaid" &&
                    <>
                        <span className='text-gray-600 text-sm font-semibold'>Next</span>
                        <button onClick={() => actionFuntion(bookingData)} className='text-xs w-[90px] flex items-center justify-center px-3 rounded-full p-[2px] shadow-md transition bg-green-400 hover:bg-green-500 border-none text-white font-bold '>Confirm</button>
                    </>


                } */}
                {
                    bookingStatus == "confirm" &&
                    <>
                        <span className='text-gray-600 text-sm font-semibold'>Next</span>
                        <button onClick={() => actionFuntion(bookingData)} className='text-xs w-[90px] flex items-center justify-center px-3 rounded-full p-[2px] shadow-md transition bg-blue-400 hover:bg-blue-500 border-none text-white font-bold '>Check In</button>
                    </>
                }
                {
                    bookingStatus == "checked" &&
                    <>
                        <span className='text-gray-600 text-sm font-semibold'>Next</span>
                        <button onClick={() => actionFuntion(bookingData)} className='text-xs w-[90px] flex items-center justify-center px-3 rounded-full p-[2px] shadow-md transition bg-yellow-400 hover:bg-yellow-500 border-none text-white font-bold'>Check Out</button>
                    </>
                }
                {
                    bookingStatus == "completed" &&
                    <>
                        <span className='text-gray-600 text-sm font-semibold'>Status</span>
                        <span disabled className='text-xs px-3 rounded-full p-[2px] shadow-md w-[90px] flex items-center justify-center transition bg-green-50 border-none text-green-600 font-bold '>Completed</span>
                    </>
                }
                {
                    bookingStatus == "canceled" &&
                    <>
                        <span className='text-gray-600 text-sm font-bold'>Status</span>
                        <span disabled className='text-xs w-[90px] px-3 rounded-full p-[2px] flex items-center justify-center shadow-md  transition bg-red-50 border-none text-red-600 font-bold '>Cancel</span>
                    </>
                }
                
                {
                    bookingStatus == "pending" &&
                    <>
                        <span className='text-gray-600 text-sm font-semibold'>Status</span>
                        <span disabled className='text-xs px-3 rounded-full p-[2px] shadow-md w-[90px] flex items-center justify-center transition bg-yellow-50 border-none text-yellow-600 font-bold '>Pending</span>
                    </>
                }
            </div>
        </div>
    )
}

export default BookingCard