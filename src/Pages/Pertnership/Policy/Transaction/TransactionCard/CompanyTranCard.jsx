import React from 'react'
import { Link } from 'react-router-dom';

const CompanyTransactionCard = ({ data }) => {
    const { amount, date, mathod, details, invoice_id, status, time, user_email, user_id, user_name, user_photo } = data;
    // console.log(data)
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 w-full bg-white p-2 shadow rounded-lg">
            <div className="">
                <div className="df">
                    <h5 className='text-gray-600 text-sm font-semibold'>{user_name}</h5>
                    <span className='text-xs font-semibold text-gray-500'>Id: {user_id}</span>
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
            <div className="flex flex-col justify-center">
                <h5 className='text-gray-600 text-sm font-semibold'>{date}</h5>
                <span className='text-xs font-semibold'>{time}</span>
            </div>
            <div className="flex flex-col justify-center">
            <Link to={`/booking/2`}><p className='text-gray-600 font-semibold text-sm'><span className=' hover:text-blue-600 '>#7677677s</span></p></Link>
            </div>
            <div className="flex flex-col justify-center">
                <h5 className='text-gray-600 text-sm font-semibold'>{amount} BDT</h5>
            </div>
            <div className="flex flex-col justify-center">
                <h5 className='text-gray-600 text-sm font-semibold'>{mathod}</h5>
            </div>
            <div className="flex flex-col justify-center">
                <Link to={`/invoice/${invoice_id}`}><span className='text-gray-600 text-sm font-semibold hover:text-blue-500 transition'>{invoice_id}</span></Link>
            </div>
            <div className="flex flex-col justify-center">
                <span className={`${status === "Recevie" ? " text-green-400 shadow px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${status === "Completed" ? "text-green-500 shadow px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${status === "Payment" ? "text-orange-400 shadow px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""}`}>{status}</span>
            </div>
        </div>
    )
}

export default CompanyTransactionCard