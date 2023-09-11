import React from 'react'
import { Link } from 'react-router-dom';

const BlogCard = ({ data, index}) => {
    const { title, description, id, hotel, images, slag, creator_id, created_by, created_at } = data;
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
                        <span className='text-xs font-semibold text-gray-500'>{index + 1}</span>

                    </div>
                    <div className="">
                        {
                            images.length ?
                                <img className='w-16' src={images[0].image} alt="" />
                                 :
                                <span className='text-gray-300 text-xl font-bold'>No image</span>
                        }
                    </div>
                </div>
            </div>
            <div className="flex items-center">

                <span className='text-gray-500 font-semibold'>{title}</span>
            </div>
            <div className="flex items-center">
                <span className='text-gray-600 text-sm'>{description.slice(0, 45) + "..."}</span>
            </div>
            <div className="flex items-center">
                <span className='text-gray-600 text-sm font-semibold'>{created_at}</span>
            </div>
            <div className="flex items-center justify-around">
                <Link to={`/blog/${slag}`}> <span className='text-xs font-bold hover:text-blue-500'>Details</span></Link>
                <input type="checkbox" className="toggle toggle-sm toggle-success" checked />

            </div>
        </div>
    )
}

export default BlogCard;