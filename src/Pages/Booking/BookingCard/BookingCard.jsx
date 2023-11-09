import React from 'react'
import { Link } from 'react-router-dom';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';
import { HiOutlineArrowNarrowLeft } from 'react-icons/hi';

const BookingCard = ({ bookingData, index, actionFuntion }) => {
    console.log(bookingData)
    const { user_id, user_name, booking_status, user_email, user_image, room_title, adult, booking_id, checkin, checkout, quantity, total_amount, contact, child, hotel, created_at, status } = bookingData;



    return (
        <div className="p-2 grid grid-cols-2 md:grid-cols-5 gap-3 bg-white shadow-md rounded-md">
            <div className='user-info flex  gap-2'>
                <div className="avatar">
                    <div className="w-12 h-12 rounded-full">
                        {
                            user_image
                                ?
                                <img
                                    src={user_image}
                                    onError={(e) => {
                                        e.target.src = "https://img.freepik.com/free-icon/user_318-159711.jpg";
                                    }}
                                    alt="User Image"
                                />
                                :
                                <img src="https://img.freepik.com/free-icon/user_318-159711.jpg" />
                        }
                    </div>
                </div>
                <div className="flex flex-col mt-1">
                    <Link to={`/user/details/${booking_id}`}>
                        <p className='text-gray-600 capitalize text-sm hover:text-blue-500 font-bold'>{user_name}</p>
                    </Link>
                    <span className='text-xs font-semibold'>{user_email.slice(0, 20)}</span>
                </div>
            </div>
            <div className="flex flex-col justify-center">
                <Link to={`/booking/${booking_id}`}><p className='text-gray-600  hover:text-blue-400 font-bold text-sm '>Order Id: <span className=' hover:text-blue-600 '>{booking_id}</span></p></Link>
                <p className='text-sm text-gray-600 font-semibold'>Total Amount: BDT <span>{total_amount}</span></p>

            </div>
            <div className="flex flex-col justify-center">
                <p className='text-sm font-semibold text-gray-500'>Total room: {quantity}</p>
                <h3 className='text-gray-600 text-sm font-semibold'>{room_title}</h3>

            </div>
            <div className="flex flex-col justify-center gap-1">
                <p className='flex items-center gap-2 text-xs font-semibold mr-1 text-gray-600'>Check In <HiOutlineArrowNarrowRight /> <span className=' '>{checkin}</span></p>
                <p className='flex items-center gap-2 text-xs font-semibold mr-1 text-gray-600'>Check Out <HiOutlineArrowNarrowLeft /> <span className=' '>{checkout}</span></p>
            </div>
            <div className="flex flex-col justify-center items-center">


                {
                    booking_status == 1 &&
                    <>
                        <span className='text-gray-600 text-sm font-semibold'>Next</span>
                        <button onClick={() => actionFuntion(bookingData)} className='text-xs w-[90px] flex items-center justify-center px-3 rounded-full p-[2px] shadow-md transition bg-green-400 hover:bg-green-500 border-none text-white font-bold '>Confirm</button>
                    </>


                }
                {
                    booking_status == 2 &&
                    <>
                        <span className='text-gray-600 text-sm font-semibold'>Next</span>
                        <button onClick={() => actionFuntion(bookingData)} className='text-xs w-[90px] flex items-center justify-center px-3 rounded-full p-[2px] shadow-md transition bg-blue-400 hover:bg-blue-500 border-none text-white font-bold '>Check In</button>
                    </>
                }
                {
                    booking_status == 3 &&
                    <>
                        <span className='text-gray-600 text-sm font-semibold'>Next</span>
                        <button onClick={() => actionFuntion(bookingData)} className='text-xs w-[90px] flex items-center justify-center px-3 rounded-full p-[2px] shadow-md transition bg-yellow-400 hover:bg-yellow-500 border-none text-white font-bold'>Check Out</button>
                    </>
                }
                {
                    booking_status == 4 &&
                    <>
                        <span className='text-gray-600 text-sm font-semibold'>Status</span>
                        <button disabled className='text-xs px-3 rounded-full p-[2px] shadow-md w-[90px] flex items-center justify-center transition bg-green-50 border-none text-green-600 font-bold '>Completed</button>
                    </>
                }
                {
                    booking_status == 5 &&
                    <>
                        <span className='text-gray-600 text-sm font-bold'>Status</span>
                        <span disabled className='text-xs w-[90px] px-3 rounded-full p-[2px] flex items-center justify-center shadow-md  transition bg-red-50 border-none text-red-600 font-bold '>Cancel</span>
                    </>
                }
            </div>
        </div>
    )
}

export default BookingCard