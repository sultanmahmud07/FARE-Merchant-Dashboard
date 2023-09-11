import React from 'react'
import { Link } from 'react-router-dom';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';
import { HiOutlineArrowNarrowLeft } from 'react-icons/hi';

const BookingCard = ({ bookingData, index }) => {
    console.log(bookingData)
    const { user_id, user_name, booking_status, user_email, user_image, room_title, adult, booking_id, checkin, checkout, quantity, total_amount, contact, child, hotel, created_at, status } = bookingData;
    return (
        <div className="p-2 grid grid-cols-2 md:grid-cols-5 gap-3 bg-white shadow-md rounded-md">
            <div className='user-info flex  gap-2'>
                <div className="avatar">
                    <div className="w-12 h-12 rounded-full">
                        {
                            user_image ? <img src={user_image} /> : <img src="https://img.freepik.com/free-icon/user_318-159711.jpg" />
                        }
                    </div>
                </div>
                <div className="flex flex-col mt-1">
                    <Link to={`/user/details/${booking_id}`}>
                        <p className='text-gray-600 text-sm hover:text-blue-500 font-bold'>{user_name}</p>
                    </Link>
                    <span className='text-xs font-semibold'>{user_email}</span>
                </div>
            </div>
            <div className="flex flex-col justify-center">
                <h3 className='text-gray-600 text-sm font-bold'>{room_title}</h3>
                <p className='text-sm font-semibold text-gray-500'>Total room: {quantity}</p>

            </div>
            <div className="flex flex-col justify-center">
                <p className='text-sm text-gray-600 font-bold'>Total Amount: $<span>{total_amount}</span></p>
                <Link to={`/booking/${index + 1}`}><p className='text-gray-600 font-semibold text-sm'>Order Id: <span className=' hover:text-blue-600 '>{booking_id}</span></p></Link>

            </div>
            <div className="flex flex-col justify-center gap-1">
                <p className='flex items-center gap-2 text-xs font-semibold mr-1 text-gray-600'>Check In <HiOutlineArrowNarrowRight /> <span className=' '>{checkin}</span></p>
                <p className='flex items-center gap-2 text-xs font-semibold mr-1 text-gray-600'>Check Out <HiOutlineArrowNarrowLeft /> <span className=' '>{checkout}</span></p>
            </div>
            <div className="flex flex-col justify-center items-center">


                {
                    booking_status === 0 ?
                        <div className="flex justify-center flex-col items-center gap-1">
                            <button className='btn btn-success btn-xs btn-outline w-full'>Confirm</button>
                            <button className='btn btn-error btn-xs btn-outline w-full'>Cancel</button>
                        </div>
                        :
                        <>
                            <span className='text-gray-600 text-sm font-bold'>Status</span>
                            <span className={`${booking_status === 3 ? " text-red-400 bg-red-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${booking_status === 2 ? "text-green-500 bg-green-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${booking_status === "Pending" ? "text-orange-400 bg-orange-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${booking_status === 1 ? " text-yellow-400 bg-yellow-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""}`}>
                                {
                                    `${booking_status === 2 ? "Completed" : ""}
                                     ${booking_status === 1 ? "Paid" : ""}
                                     ${booking_status === 3 ? "Cancel" : ""}`
                                }
                            </span></>
                }
            </div>
        </div>
    )
}

export default BookingCard