import React from 'react'
import { Link } from 'react-router-dom';
import { FiEdit } from 'react-icons/fi';
import { MdDeleteSweep } from 'react-icons/md';
import ConfirmationModal from '../../../Shared/ConfirmationModal/ConfirmationModal';
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import BASEURL from '../../../../../Constants';
import { format, render, cancel, register } from 'timeago.js';
 
// or
import * as timeago from 'timeago.js';

const BlogCard = ({ data, refetch, index }) => {
    const [deleteingPolicy, setdeleteingPolicy] = useState(null);
    const { title, description, id, hotel, images, slag, creator_id, created_by, createdAt } = data;
    // console.log(data)

    //=====================================================
    //  <<<<<  This is Blog Data Delete function >>>>>>>>>
    //=====================================================
    const handleBlogDelete = async (blog) => {
        try {
            const response = await axios.delete(`${BASEURL}/partner/blog/${blog?._id}`, {
                headers: {
                    Authorization:  localStorage.getItem("token")
                }
            });

            toast.success(`${response.data.message}`)
            console.log(response.data);
            setdeleteingPolicy(null)
            refetch()
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            throw new Error(error?.response?.data?.message);
        }
    }

    //  <<<<<  This is Modull Close function >>>>>>>>>>>>>>>>>>
    const cencelModal = () => {
        setdeleteingPolicy(null)
    };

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
                                <img className='w-16' src={images[0].imageUrl} alt="" />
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
                <span className='text-gray-600 text-sm font-semibold'>{format(createdAt)}</span>
            </div>
            <div className="flex items-center justify-around">
                <Link to={`/blog/${slag}`}> <span className='  font-bold hover:text-blue-500'><FiEdit /></span></Link>
                {/* <span className='text-xl  font-bold hover:text-blue-500'><MdDeleteSweep /></span> */}
                <label onClick={() => setdeleteingPolicy(data)} htmlFor="confirmation-modal" className='text-xl cursor-pointer  text-gray-400 hover:text-red-400'><MdDeleteSweep /></label>
                <input type="checkbox" className="toggle toggle-sm toggle-success" checked />

            </div>
            {
                deleteingPolicy && <ConfirmationModal
                    title={`Are you sure you want to delete?`}
                    message={`If you delete ${deleteingPolicy?.title}. It cannot be undon`}
                    closeModal={cencelModal}
                    successAction={handleBlogDelete}
                    successButton={`Delete`}
                    modalData={deleteingPolicy}
                ></ConfirmationModal>
            }
        </div>
    )
}

export default BlogCard;