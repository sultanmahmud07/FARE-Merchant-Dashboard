import React from 'react'
import { Link } from 'react-router-dom';

const SingleUser = ({ data }) => {
    const {  index,  user_email, user_id, user_name, user_photo } = data;
    // console.log(data)
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 w-full bg-white p-2 shadow rounded-lg">
            <div className="">
                {/* <div className="df">
                    <h5 className='text-gray-600 text-sm font-semibold'>{user_name}</h5>
                    <span className='text-sm font-semibold text-gray-500'>Id: {user_id}</span>
                </div> */}
                <div className="flex items-center gap-2">
                    <div className="w-12 h-12">
                        <img src={user_photo} alt="" />
                    </div>
                    <div className="">
                        <Link to={`/user/details/${user_id}`}><h5 className='text-gray-600 hover:text-blue-500 text-sm font-semibold'>{user_name}</h5></Link>
                        <span className='text-xs font-semibold text-gray-500'>{user_email}</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center">
                
                <span className='text-gray-500 text-xs font-semibold'>Rd - 15, Bonani, Dhaka, Bangladesh</span>
            </div>
            <div className="flex items-center">
                <span className='text-gray-600 text-sm font-semibold'>01785637829</span>
            </div>
            <div className="flex items-center">
                <span className='text-gray-600 text-sm font-semibold'>Id: {user_id}</span>
            </div>
            <div className="flex items-center">
            <Link to={`/booking/${index + 1}`}><h5 className='text-gray-600 text-sm font-semibold hover:text-blue-500 transition'>#342539542</h5></Link>
            </div>
        </div>
    )
}

export default SingleUser;