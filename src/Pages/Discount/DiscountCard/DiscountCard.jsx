import React from 'react'
import { Link } from 'react-router-dom';

const DiscountCard = ({ data , index }) => {
    const {   user_email, title, user_id, user_name, user_photo, status, amount } = data;
    // console.log(data)
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 w-full bg-white p-2 shadow rounded-lg">
            <div className="flex items-center gap-5">
            <span className='text-gray-600 text-sm font-semibold'>{index + 1}</span>
            <Link to={''}><span className='text-gray-600 text-sm font-semibold hover:text-blue-500'>{user_name}</span></Link>
            </div>
            
            <div className="">
            <Link to={``}> <span className='text-gray-600 text-sm  font-semibold hover:text-blue-500'>{title}</span></Link>
            </div>
            <div className="flex items-center justify-center">
                <span className='text-gray-600 text-sm  font-semibold'>{amount} %</span>
            </div>
            <div className="flex items-center justify-center">
              <Link to={`user/details/${index + 1}`}> <span className='text-gray-500 text-xs font-semibold hover:text-blue-500'>SYBERMON990</span></Link>
            </div>
            <div className="flex items-center justify-center">
            <h5 className='text-gray-600 text-sm font-semibold'>{status}</h5>
            </div>
        </div>
    )
}

export default DiscountCard;