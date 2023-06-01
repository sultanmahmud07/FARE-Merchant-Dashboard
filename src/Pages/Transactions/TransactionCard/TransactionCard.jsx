import React from 'react'

const TransactionCard = ({ data }) => {
    const { amount, date, details, invoice_id, status, time, user_email, user_id, user_name, user_photo } = data;
    // console.log(data)
    return (
        <div className="grid grid-cols-2 lg:grid-cols-12 w-full bg-white p-2 shadow rounded-lg">
            <div className="lg:col-span-4">
                <div className="flex gap-5">
                    <div className="w-12 h-12">
                        <img src={user_photo} alt="" />
                    </div>
                    <div className="df">
                        <h5  className='text-gray-600 text-sm font-semibold'>{user_name}</h5>
                        <span  className='text-sm font-semibold text-gray-500'>Id: {user_id}</span>
                    </div>
                </div>
            </div>
            <div className="lg:col-span-2">
                <h5 className='text-gray-600 text-sm font-semibold'>{date}</h5>
                <span className='text-xs font-semibold'>{time}</span>
            </div>
            <div className="lg:col-span-2">
            <span className='text-gray-600 text-sm font-semibold'>{invoice_id}</span>
            </div>
            <div className="lg:col-span-2">
            <h5 className='text-gray-600 text-sm font-semibold'>${amount} USD</h5>
            </div>
            <div className="lg:col-span-2">
            <span className={`${status === "Recevie" ? " text-green-400 shadow px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${status === "Completed" ? "text-green-500 shadow px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${status === "Payment" ? "text-orange-400 shadow px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""}`}>{status}</span>
            </div>
        </div>
    )
}

export default TransactionCard