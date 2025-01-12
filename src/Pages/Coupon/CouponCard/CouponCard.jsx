import React from 'react'
import { Link } from 'react-router-dom';

const CouponCard = ({ data , index }) => {
    const {   code, endDate, name, limit, discType, startDate, status, discAmount } = data;
    console.log(data)
    return (
        <div className="grid px-5 grid-cols-2 md:grid-cols-4 lg:grid-cols-5 w-full bg-white p-2 shadow rounded-lg">
            <div className="flex items-center gap-5">
            <Link to={''}><span className='text-gray-600 text-sm font-semibold hover:text-blue-500'>{limit}</span></Link>
            </div>
            
            <div className="">
            <Link to={``}> <span className='text-gray-600 text-sm  font-semibold hover:text-blue-500'>{name}</span></Link>
            </div>
            <div className="flex items-center justify-center">
                <span className='text-gray-600 text-sm  font-semibold'>{discAmount} %</span>
            </div>
            <div className="flex items-center justify-center">
              <Link to={`user/details/${index + 1}`}> <span className='text-gray-500 text-xs font-semibold hover:text-blue-500'>{code}</span></Link>
            </div>
            <div className="flex items-center justify-center">
            <h5 className='text-gray-600 text-sm font-semibold'>{status}</h5>
            </div>
        </div>
    )
}

export default CouponCard;