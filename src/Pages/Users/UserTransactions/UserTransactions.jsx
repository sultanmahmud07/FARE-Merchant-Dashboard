import React from 'react'
import { FaUserAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import TransactionCard from '../../Transactions/TransactionCard/TransactionCard';

const UserTransactions = () => {
    const transctionData = [
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 250,
            mathod: "Bkash",
            status: "Payment",
            details: "Details"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 250,
            mathod: "Bkash",
            status: "Recevie",
            details: "Details"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 250,
            mathod: "Bkash",
            status: "Payment",
            details: "Payment"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 250,
            mathod: "Bkash",
            status: "Recevie",
            details: "Details"

        }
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
                    <h3 className='font-semibold text-xl'>Transaction</h3>
                    <ul className="flex gap-3 items-center font-semibold text-sm">
                        <Link to={`/user/details/323232`}><li>Details</li></Link>
                        <Link to={`/user/booking/2`}><li>Booking</li></Link>
                        <Link className='text-blue-500 font-semibold' to={`/user/transaction/2`}><li>Transaction</li></Link>
                        <li></li>
                    </ul>
                    {/* <span className='p-1 px-4 border rounded-md text-sm cursor-pointer font-semibold flex items-center gap-2'><MdEdit/> <span>Update Details</span></span> */}
                </div>
                <div className="p-5 border_bottom bg-[#F9FAFD] py-2">


                    <div className="bg-white">
                        <div className="grid grid-cols-2 lg:grid-cols-7 w-full bg-[#EDF2F9] px-5 shadow-md py-2 mt-2">
                            <div className="">
                                <h2 className='text-gray-600 text-sm font-bold'>Name/Company</h2>
                            </div>
                            <div className="">
                                <h2 className='text-gray-600 text-sm font-bold'>Date</h2>
                            </div>
                            <div className="">
                                <h2 className='text-gray-600 text-sm font-bold'>Order Id</h2>
                            </div>
                            <div className="">
                                <h2 className='text-gray-600 text-sm font-bold'>Amount</h2>
                            </div>
                            <div className="">
                                <h2 className='text-gray-600 text-sm font-bold'>Mathod</h2>
                            </div>
                            <div className="">
                                <h2 className='text-gray-600 text-sm font-bold'>Transaction Id</h2>
                            </div>
                            <div className="">
                                <h2 className='text-gray-600 text-sm font-bold'>Status</h2>
                            </div>
                        </div>
                        <div className=' flex flex-col gap-2 px-5 mt-2'>
                            {
                                transctionData.map((data, i) => <TransactionCard
                                    key={i}
                                    data={data} >
                                </TransactionCard>)
                            }
                        </div>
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

export default UserTransactions;