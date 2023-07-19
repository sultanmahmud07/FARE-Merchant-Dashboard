import React from 'react'
import { FaUserAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import BookingCard from '../../Booking/BookingCard/BookingCard';

function UserBookings() {
    const allBookings = [
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Completed",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Cencle",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Completed",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Completed",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Completed",

        },
    ]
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
                    <h3 className='font-semibold text-xl'>Bookings</h3>
                    <ul className="flex gap-3 items-center font-semibold text-sm">
                        <Link to={`/user/details/323232`}><li>Details</li></Link>
                        <Link className='text-blue-500 font-semibold' to={`/user/booking/2`}><li>Booking</li></Link>
                        <Link to={`/user/transaction/2`}><li>Transaction</li></Link>
                        <li></li>
                    </ul>
                    {/* <span className='p-1 px-4 border rounded-md text-sm cursor-pointer font-semibold flex items-center gap-2'><MdEdit/> <span>Update Details</span></span> */}
                </div>
                <div className="p-5 border_bottom bg-[#F9FAFD] py-2">


                <div className="grid grid-cols-1 gap-1">
                {
                    allBookings.map((booking, index) => <BookingCard
                        key={index}
                        index={index}
                        bookingData={booking}
                    ></BookingCard>)
                }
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

export default UserBookings