import React from 'react'
import { FaUserAlt } from 'react-icons/fa';
import { MdEdit } from 'react-icons/md';
import { BsCheckLg } from 'react-icons/bs';
import { Link } from 'react-router-dom';


const UserDetails = () => {
    return (
        <div className=" text-gray-600">
            <div className='shadow-md rounded-md mt-2 bg-white'>
                <div className="flex justify-between items-center border_bottom p-5">
                    <h3 className='font-semibold text-xl'>Tony Robbins (<span className='text-blue-500'>tony@gmail.com</span>)</h3>
                    <h3 className='flex items-center gap-2 text-sm font-semibold'><span>CUSTOMER</span> <span><FaUserAlt></FaUserAlt></span></h3>
                </div>
                <div className="p-5 flex gap-2 items-center">
                    <span className='text-green-500 text-xl'><FaUserAlt></FaUserAlt></span>
                    <div className="flex flex-col">
                        <h5>Customer was created</h5>
                        <span className='text-sm'>Jan 12, 11:13 PM</span>
                    </div>
                </div>
            </div>
            {/* user details boxs */}
            <div className="bg-white mt-5 shadow-md rounded-md">
                <div className="border_bottom p-5 flex items-center justify-between">
                    <h3 className='font-semibold text-xl'>Details</h3>
                    <ul className="flex gap-3 items-center font-semibold text-sm">
                        <Link className='text-blue-500 font-semibold' to={`/user/details/323232`}><li>Details</li></Link>
                        <Link to={`/user/booking/2`}><li>Booking</li></Link>
                        <Link to={`/user/transaction/2`}><li>Transaction</li></Link>
                        <li></li>
                    </ul>
                    {/* <span className='p-1 px-4 border rounded-md text-sm cursor-pointer font-semibold flex items-center gap-2'><MdEdit/> <span>Update Details</span></span> */}
                </div>
                <div className="p-5 border_bottom bg-[#F9FAFD] py-4">

                    <div className="ll">
                        <p className=' font-bold text-gray-500'>User info</p>
                        <h4 className='text-xl font-bold my-1'>Antonio Banderas</h4>
                        <p className='text-sm text-gray-500 md:w-2/3 text-start'>4th Floor, House: 04 Road: 15, Block: D Banani, Dhaka-1213 Bangladesh</p>
                        <p className='text-sm text-blue-500 mt-2'>example@gmail.com</p>
                        <p className='text-sm text-blue-500'>+8801889167351</p>
                    </div>


                </div>
                <div className="w-full p-5">
                    {/* <div className="w-full flex justify-end items-center gap-5">
                        <span className='p-1 px-4 border rounded-md text-sm cursor-pointer font-semibold'>Refund</span>
                        <span className='p-1 px-4 border rounded-md text-sm cursor-pointer font-semibold flex items-center gap-2'><BsCheckLg /> Save Change</span>
                    </div> */}
                </div>
            </div>
        </div>
    )
}

export default UserDetails