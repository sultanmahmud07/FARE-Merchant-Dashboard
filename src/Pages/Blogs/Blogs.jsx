import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaHotel } from 'react-icons/fa';
import { FaUserCheck } from 'react-icons/fa';
import { MdAdd } from 'react-icons/md';
import { BsListCheck } from 'react-icons/bs';
import ShowBlogs from './ShowBlogs/ShowBlogs';
import AddBlogs from './AddBlogs/AddBlogs';
import AddBlogCategory from './AddBlogCategory/AddBlogCategory';

const Blogs = () => {
  const [activeTab, setActiveTab] = useState(1);

  const handleTabChange = (tabNumber) => {
      setActiveTab(tabNumber);
  };
  
  return (
    <div className=' rounded-md shadow-md'>
            <div className="">
                <div className='flex p-2 px-5 rounded-md bg-white flex-row-reverse items-center justify-between gap-5 border-b '>
                    <div className="w-96 text-sm">
                        <div className="flex ">
                            <button
                                className={`w-full pb-2 flex items-center justify-center text-gray-600 font-semibold  ${activeTab === 1 ? 'athor_items_active bg-white' : 'bg-white'
                                    }`}
                                onClick={() => handleTabChange(1)}
                            >
                                <h2 className='flex items-center gap-2'> <span className='text-blue-400 font-bold text-xl'><BsListCheck /></span>Blogs list</h2>

                            </button>
                            <button
                                className={`w-full pb-2 flex items-center justify-center text-gray-600 font-semibold ${activeTab === 2 ? 'athor_items_active bg-white' : 'bg-white'
                                    }`}
                                onClick={() => handleTabChange(2)}
                            >
                                <h2 className='flex items-center gap-2'> <span className='text-blue-400 font-bold text-xl '><MdAdd /></span> Add Blog</h2>
                            </button>
                            <button
                                className={`w-full pb-2 flex items-center justify-center text-gray-600 font-semibold ${activeTab === 3 ? 'athor_items_active bg-white' : 'bg-white'
                                    }`}
                                onClick={() => handleTabChange(3)}
                            >
                                <h2 className='flex items-center gap-2'> <span className='text-blue-400 font-bold text-xl '><MdAdd /></span> Add Category</h2>
                            </button>
                        </div>
                    </div>
                    <h2 className='text-2xl pb-2 font-semibold text-gray-600  capitalize flex items-center gap-2'><FaHotel /> <span>Manage Blogs</span></h2>
                </div>

                <div className="">
                    {activeTab === 1 &&
                        <div>
                         <ShowBlogs></ShowBlogs>
                        </div>
                    }
                    {activeTab === 2 &&
                        <div>
                         <AddBlogs></AddBlogs>
                        </div>
                    }
                    {activeTab === 3 &&
                        <div>
                         <AddBlogCategory></AddBlogCategory>
                        </div>
                    }
                </div>
            </div>

    </div>
  )
}

export default Blogs