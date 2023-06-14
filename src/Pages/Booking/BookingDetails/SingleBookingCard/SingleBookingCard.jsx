import React from 'react'
import { Link } from 'react-router-dom';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';
import { HiOutlineArrowNarrowLeft } from 'react-icons/hi';

const SingleBookingCard = () => {
    return (
        <div className="p-2 grid grid-cols-2 md:grid-cols-4 gap-3 shadow-sm">

            <div className="flex flex-col justify-center">
                <h3 className='text-gray-600 text-sm font-semibold'>Single Room with Belconi</h3>
                <p className='text-sm font-semibold text-gray-500'>Room No: 4</p>

            </div>
            <div className="flex flex-col justify-center">
                <p className='text-sm text-gray-600 font-semibold'>Total Amount: <span>459 BDT</span></p>
                <Link to=""><p className='text-gray-600 font-semibold text-sm'>Order Id: <span className=' hover:text-blue-600 '>A232328r53</span></p></Link>

            </div>
            <div className="flex flex-col justify-center gap-1">
                <p className='flex items-center gap-2 text-xs font-semibold mr-1 text-gray-600'>Check In <HiOutlineArrowNarrowRight /> <span className=' '>22-06-2023</span></p>
                <p className='flex items-center gap-2 text-xs font-semibold mr-1 text-gray-600'>Check Out <HiOutlineArrowNarrowLeft /> <span className=' '>28-06-2023</span></p>
            </div>
            <div className="flex flex-col justify-center items-center">
                <span className='text-gray-500 text-xs font-bold'>5099 BDT</span>
                {/* <span className={`${status === "Cencle" ? " text-red-400 bg-red-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${status === "Completed" ? "text-green-500 bg-green-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${status === "Pending" ? "text-orange-400 bg-orange-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""}`}>{status}</span> */}
            </div>
        </div>
    )
}

export default SingleBookingCard