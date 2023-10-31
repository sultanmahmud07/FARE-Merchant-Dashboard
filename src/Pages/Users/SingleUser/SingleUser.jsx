import React from 'react'
import { Link } from 'react-router-dom';

const SingleUser = ({ data }) => {
    const {  index,  email, id, name, image, nid, phone, account_id } = data;
    console.log(data)
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 w-full bg-white p-2 shadow rounded-lg">
            <div className="">
                {/* <div className="df">
                    <h5 className='text-gray-600 text-sm font-semibold'>{user_name}</h5>
                    <span className='text-sm font-semibold text-gray-500'>Id: {user_id}</span>
                </div> */}
                <div className="flex items-center gap-2">
                    <div className="w-12 h-12">
                        {
                            image ?
                            <img src={image}   onError={(e) => {
                                e.target.src = "https://img.freepik.com/free-icon/user_318-159711.jpg";
                            }} alt="user image" />
                            :
                            <img src="https://img.freepik.com/free-icon/user_318-159711.jpg"  alt="user image" />

                        }
                    </div>
                    <div className="">
                        <Link to={`/user/details/${id}`}><h5 className='text-gray-600 hover:text-blue-500 text-sm font-semibold'>{name}</h5></Link>
                        <span className='text-xs font-semibold text-gray-500'>{email}</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center">
                
                <span className='text-gray-500 text-xs font-semibold'>Rd - 15, Bonani, Dhaka, Bangladesh</span>
            </div>
            <div className="flex items-center">
                <span className='text-gray-600 text-sm font-semibold'>{phone}</span>
            </div>
            <div className="flex items-center">
                <span className='text-gray-600 text-sm font-semibold'>{nid}</span>
            </div>
            <div className="flex items-center">
            <Link to={`/booking/${account_id}`}><h5 className='text-gray-600 text-sm font-semibold hover:text-blue-500 transition'>{account_id}</h5></Link>
            </div>
        </div>
    )
}

export default SingleUser;