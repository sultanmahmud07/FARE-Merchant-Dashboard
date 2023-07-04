import React from 'react'
import { Link } from 'react-router-dom';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';
import { HiOutlineArrowNarrowLeft } from 'react-icons/hi';

const BookingCard = ({ bookingData, index }) => {
    const { title, check_in, user_id, check_out, user_info, price, order_id, user_name, phone_no, date, status } = bookingData;
    return (
        <div className="p-2 grid grid-cols-2 md:grid-cols-5 gap-3 bg-white shadow-md rounded-md">
            <div className='user-info flex  gap-2'>
                <div className="avatar">
                    <div className="w-12 h-12 rounded-full">
                        <img src="https://img.freepik.com/free-icon/user_318-159711.jpg" />
                    </div>
                </div>
                    <div className="flex flex-col mt-1">
                <Link to={`/user/details/${user_id}`}>
                        <p className='text-gray-600 text-sm hover:text-blue-500 font-bold'>Sultan Mahmud</p>
                </Link>
                        <span className='text-xs font-semibold'>sultan@gmail.com</span>
                    </div>
            </div>
            <div className="flex flex-col justify-center">
                <h3 className='text-gray-600 text-sm font-bold'>{title}</h3>
                <p className='text-sm font-semibold text-gray-500'>Room No: 4</p>

            </div>
            <div className="flex flex-col justify-center">
                <p className='text-sm text-gray-600 font-bold'>Total Amount: $<span>{price}</span></p>
                <Link to={`/booking/${index + 1}`}><p className='text-gray-600 font-semibold text-sm'>Order Id: <span className=' hover:text-blue-600 '>{order_id}</span></p></Link>

            </div>
            <div className="flex flex-col justify-center gap-1">
                <p className='flex items-center gap-2 text-xs font-semibold mr-1 text-gray-600'>Check In <HiOutlineArrowNarrowRight /> <span className=' '>{date}</span></p>
                <p className='flex items-center gap-2 text-xs font-semibold mr-1 text-gray-600'>Check Out <HiOutlineArrowNarrowLeft /> <span className=' '>{date}</span></p>
            </div>
            <div className="flex flex-col justify-center items-center">
              
                
                {
                status === "Pending" ? 
                <div className="flex justify-center flex-col items-center gap-1">
                 <button className='btn btn-success btn-xs btn-outline w-full'>Confirm</button> 
                <button className='btn btn-error btn-xs btn-outline w-full'>Cencle</button> 
               </div>
                :
               <>
                <span className='text-gray-600 text-sm font-bold'>Statuse</span>
                <span className={`${status === "Cencle" ? " text-red-400 bg-red-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${status === "Completed" ? "text-green-500 bg-green-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${status === "Pending" ? "text-orange-400 bg-orange-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""}`}>{status}</span></>
                }
            </div>
        </div>
    )
}

export default BookingCard