import React from 'react'
import { Link } from 'react-router-dom';
import { format, render, cancel, register } from 'timeago.js';
const TransactionCard = ({ data }) => {
    // const {user_id, account, amount, id, payment_method, note, createdAt,  transaction_id, email, created_at,  status, time, booking_id, user, } = data;
    const {transaction, user } = data;
    console.log(data)
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 w-full bg-white p-2 shadow rounded-lg">
            <div className="">
                <div className="df">
                    <h5 className='text-gray-600 text-sm font-semibold'>{user?.name}</h5>
                    <span className='text-xs font-semibold text-gray-500'>{user?.email}</span>
                </div>
                {/* <div className="flex gap-5">
                    <div className="w-12 h-12">
                        <img src={user_photo} alt="" />
                    </div>
                    <div className="df">
                        <h5 className='text-gray-600 text-sm font-semibold'>{user_name}</h5>
                        <span className='text-sm font-semibold text-gray-500'>Id: {user_id}</span>
                    </div>
                </div> */}
            </div>
            <div className="flex flex-col justify-center items-center">
                {/* <h5 className='text-gray-600 text-sm font-semibold'>{transaction?.createdAt ? `${transaction?.createdAt}` : "N/A"}</h5> */}
                <h5 className='text-gray-600 text-sm font-semibold'>{transaction?.createdAt ? `${format(`${transaction?.createdAt}`, 'en_US')}` : "N/A"}</h5>
                {/* <span className='text-xs font-semibold'>{transaction?.time  ? `${transaction?.time}` : "N/A"}</span> */}
            </div>
            {/* <div className="flex flex-col justify-center">
            <Link to={`/booking/${booking_id}`}><p className='text-gray-600 font-semibold text-sm'><span className=' hover:text-blue-600 '>#7677677s{booking_id}</span></p></Link>
            </div> */}
            <div className="flex flex-col justify-center">
                <h5 className='text-gray-600 text-sm font-semibold'>{transaction?.amount} BDT</h5>
            </div>
            <div className="flex flex-col justify-center">
                <h5 className='text-gray-600 text-sm font-semibold'>{transaction?.payment_method}</h5>
            </div>
            <div className="flex flex-col justify-center">
                <Link to={`/invoice/${transaction?.order_id}`}><span className='text-gray-600 text-sm font-semibold hover:text-blue-500 transition'>{transaction?.transaction_id}</span></Link>
            </div>
            <div className="flex flex-col justify-center">
               <span className='text-xs'>{transaction?.note}</span>
                {/* <span className={`${status === "Recevie" ? " text-green-400 shadow px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${status === "Completed" ? "text-green-500 shadow px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${status === "Payment" ? "text-orange-400 shadow px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""}`}>{status}</span> */}
            </div>
        </div>
    )
}

export default TransactionCard