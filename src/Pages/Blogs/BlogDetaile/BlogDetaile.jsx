import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { FiEdit } from 'react-icons/fi';
import { MdDelete } from 'react-icons/md';
import { IoIosCloseCircleOutline } from 'react-icons/io';
import { BsListCheck } from 'react-icons/bs';
import { FaHotel } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';
import BASEURL from '../../../../Constants';
import { useState } from 'react';
import EditImagesSelectBox from './EditImageSelectBox/EditImageSelectBox';
import Loader from '../../Shared/Loader/Loader';

const BlogsDetailsPage = () => {
    const { slag } = useParams()
    const [selectedImages, setSelectedImages] = useState([]);
    const [name, setName] = useState('');
    // const [slag, setSlag] = useState('');
    const [status, setStatus] = useState(1);
    const [previousTitle, setPreviousTitle] = useState("");
    const [previousDescription, setPreviousDescription] = useState("");
    const partnerId = localStorage.getItem("user_id")
    const hotelSlag = localStorage.getItem("hotel_slag")


    const handleNameChange = (event) => {
        const newName = event.target.value;
        const formattedName = newName.replace(/[ /,\\|{}[\]?><=+\-#$%!`~*&^._]/g, '-').toLowerCase(); // Replace spaces with underscores and convert to lowercase
        setName(formattedName);
        setSlag(formattedName);
    };

    const handleSlagChange = (event) => {
        const newName = event.target.value;
        const formattedName = newName.replace(/[ /,\\|{}[\]?><=+\-#$%!`~*&^._]/g, '-').toLowerCase(); // Replace spaces with underscores and convert to lowercase
        setSlag(formattedName);
    };
    const handleTitleHidden = () => {
        if (status === 1) {
            setStatus(0)
        }
        else {
            setStatus(1)
        }
    }

    //==========================================================================
    //       <<<<  Partner Blog Details Data Recived function here  >>>>
    //==========================================================================
    const { data: blogData = [], isLoading, refetch } = useQuery({
        queryKey: ['blogData'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/partner-blog-details/${slag}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            )

            return response.data;
        }
    })
    useEffect(() => {
        if (!isLoading) {
            setPreviousTitle(blogData?.data[0]?.title)
            setPreviousDescription(blogData?.data[0]?.description)
        }

    }, [blogData])
    //=================================================================
    // <<<<<  Partner blogs category Data Recived function here  >>>>>>
    //=================================================================
    const { data: blogCategories = [] } = useQuery({
        queryKey: ['blogCategories'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/partner-blog-category`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            )
            return response.data;
        }
    })

    const handleUpdateBlog = async (event) => {
        event.preventDefault()
        const form = event.target;
        const title = form.title.value;
        const description = form.discription.value;
        const category = form.category.value;

        const data = {
            title,
            description,
            category_id: category

        }
        console.log(data)
        try {
            const fileDataPromises = selectedImages.map((file) => {
                return new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.readAsDataURL(file);
                    reader.onloadend = () => resolve(reader.result);
                    reader.onerror = (error) => reject(error);
                });
            });

            const base64DataArray = await Promise.all(fileDataPromises);

            handlePostBlog(data, base64DataArray);
        } catch (error) {
            console.error("Error sending images:", error);
        }
    }

    const handlePostBlog = async (data, base64DataArray) => {
        try {
            // Use the base64DataArray directly in your roomData
            let newData = {
                ...data,

            };
            if (base64DataArray.length > 0) {
                newData = {
                    ...data,
                    images: base64DataArray,
                };
            }
            const response = await axios.put(`${BASEURL}/partner/partner-blog-update/${blogData.data[0].slag}`, newData,
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            )
            toast.success(`${response.data.msg}`)
            refetch()
            setSelectedImages([])
            console.log(response.data)
            return response.data;
        }
        catch (error) {
            toast.error(`${error.response.data.message}`, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            console.log(error.response.data)
            throw new Error(error.response.data);
        }
    }

    //==========================================================================
    //       <<<<  Partner Blog Image delete function here  >>>>
    //==========================================================================
    const handleDeleteImage = async (imageData) => {
        console.log(imageData)
        try {
            const response = await axios.delete(`${BASEURL}/partner/partner-blog-image-delete/${imageData.id}`, {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token")
                }
            });

            toast.success(`Remove image`)
            // toast.success(`${response.data.msg}`)
            console.log(response.data);
            refetch()
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            throw new Error(error?.response?.data?.message);
        }
    }
    if (isLoading) {
        return <Loader></Loader>
    }
    // console.log(blogData.data[0])
    // const { images, title, description } = blogData?.data[0]
    return (
        <div className=' bg-white shadow-md'>
            <div className='bg-white lg:w-full mx-auto'>
                <div className='flex flex-row-reverse items-center justify-between gap-5 border-b py-1'>
                    <div className="w-72 text-sm font-semibold px-5">
                        <div className="flex items-center gap-3">

                            <Link to="/blog" className={`w-full flex items-center justify-center text-gray-600 font-semibold}`}>
                                <h2 className='flex items-center gap-2'> <span className='text-blue-400 font-bold text-xl'><BsListCheck /></span>Blogs list</h2>
                            </Link>
                            <button className={`w-full flex items-center athor_items_active py-2 justify-center text-gray-600 font-semibold}`}>
                                <h2 className='flex items-center gap-2'> <span className='text-blue-400 font-bold text-lg'><FiEdit /></span>Edit Blog</h2>
                            </button>
                            {/* <Link  to="/blog" className={`w-full flex items-center justify-center text-gray-600 font-semibold}`}>
                                <h2 className='flex items-center gap-2'> <span className='text-blue-400 font-bold text-xl '><MdAdd /></span> Add Blog</h2>
                            </Link> */}
                        </div>
                    </div>
                    <h2 className='text-2xl pl-5 font-semibold text-gray-600  capitalize flex items-center gap-2'><FaHotel /> <span>Manage Blogs</span></h2>
                </div>
                <div className="grid grid-cols-2 gap-5">
                    <div className="p-5">
                        <img src="https://cdn-icons-png.flaticon.com/512/6114/6114045.png" alt="" />
                    </div>
                    <form onSubmit={handleUpdateBlog} className='my-5'>
                        <div className="bg-white rounded-xl shadow-xl relative">
                            {/* <h5 className="add_h_d_heater font-bold py-3 p-5 bg-[#F9FAFD] text-gray-800 text-xl">Create a now property</h5> */}
                            <div className="input_container p-5">
                                <div className="">
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Category</span>
                                        </label>
                                        <select name='category' className="select select-sm  w-full input-bordered ">
                                            <option value={blogData.data[0]?.category_id} selected >{blogData.data[0]?.category}</option>
                                            {
                                                blogCategories &&
                                                <>
                                                    {
                                                        blogCategories.map((category, i) => {
                                                            return (
                                                                <option value={category.id}>{category.name}</option>
                                                            )
                                                        })
                                                    }
                                                </>
                                            }
                                        </select>
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Title</span>
                                        </label>
                                        <input onChange={handleNameChange} defaultValue={previousTitle} name='title' type="text" placeholder="Write blog title" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Unique Slag (not editable)</span>
                                        </label>
                                        <input
                                            readOnly
                                            defaultValue={name}
                                            value={slag}
                                            onChange={handleSlagChange}
                                            name='slag' type="text" placeholder="Write blog slag" className="input input-sm   input-bordered w-full" />

                                        {/* <label className="label">
                                            <span className="label-text text-green-500 ">{slag}</span>
                                        </label> */}
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Discription</span>
                                        </label>
                                        <textarea defaultValue={previousDescription} name='discription' className="textarea textarea-info" placeholder="Write blgo discription"></textarea>                                    </div>
                                </div>
                                <label className="label">
                                    <span className="label-text">Previous images</span>
                                </label>
                                {
                                    blogData?.data[0]?.images.length > 0 ?
                                        <div className="previous-image grid grid-cols-5  gap-3">
                                            {
                                                blogData?.data[0]?.images?.map((image, i) => {
                                                    console.log(image)
                                                    return (
                                                        <div key={i} className="image relative">
                                                            <span onClick={() => handleDeleteImage(image)} className='absolute top-0 right-0 text-2xl cursor-pointer font-semibold text-red-500'><IoIosCloseCircleOutline /></span>
                                                            <img  className='w-full rounded-md' src={image.image} alt="image" />
                                                        </div>
                                                    )
                                                })
                                            }
                                        </div>
                                        :
                                        <p className='text-gray-400 '>No images available</p>
                                }
                                <EditImagesSelectBox selectedImages={selectedImages} setSelectedImages={setSelectedImages}></EditImagesSelectBox>
                                <div className="form-control w-full pt-4">
                                    <label onClick={handleTitleHidden} className="cursor-pointer label flex items-center justify-start gap-3">
                                        <span className="label-text">Status</span>
                                        <input checked={status === 1} type="checkbox" className="checkbox checkbox-xs checkbox-primary" />
                                    </label>
                                </div>
                            </div>
                            <div className=" w-full flex justify-end top_border my-4 p-5">
                                <input className="profile_save_btn px-6 py-2" type="submit" value="Update Now"></input>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default BlogsDetailsPage