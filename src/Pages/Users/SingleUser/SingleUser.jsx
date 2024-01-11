import React from 'react'
import { Link } from 'react-router-dom';
import { format, render, cancel, register } from 'timeago.js';
 
// or
import * as timeago from 'timeago.js';
const SingleUser = ({ data }) => {
    const {  index,  email, id, name, image, nid, phone, account_id, createdAt, create_date, create_time,balance } = data;
    console.log(data)
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 w-full bg-white p-2 shadow rounded-lg">
            <div className="col-span-4">
                <div className="flex items-center gap-2 lg:gap-6">
                    <div className="w-12 h-12">
                        {
                            image ?
                            <img src={image}  className='w-full'  onError={(e) => {
                                e.target.src = "https://img.freepik.com/free-icon/user_318-159711.jpg";
                            }} alt="user image" />
                            :
                            <img   className='w-full' src="https://img.freepik.com/free-icon/user_318-159711.jpg"  alt="user image" />

                        }
                    </div>
                    <div className="">
                        <Link to={`/user/details/${id}`}><h5 className='text-gray-600 hover:text-blue-500 text-sm font-semibold'>{name  ? name : "N/A"}</h5></Link>
                        <span className='text-xs underline font-semibold text-gray-500'>{email   ? email : "N/A"}</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-col col-span-2">
                <span className='text-gray-500 text-xs font-semibold'>{create_date  ? create_date : "N/A"}</span>
                <span className='text-gray-500 text-xs font-semibold'>{create_time  ? create_time : "N/A"}</span>
                
            </div>
            <div className="flex items-center col-span-2">
                <span className='text-gray-600 text-sm font-semibold'>{phone  ? phone : "N/A"}</span>
            </div>
            <div className="flex items-center col-span-2">
                <span className='text-gray-600 text-sm font-semibold'>{nid ? nid : "N/A"}</span>
            </div>
            <div className="flex items-center justify-between gap-4 col-span-2">
             <span className='font-bold text-gray-500'>{balance ? balance : 0} BDT</span>
            <span className='text-gray-600 text-sm font-semibold'> {format(createdAt)}</span>
            </div>
        </div>
    )
}

export default SingleUser;