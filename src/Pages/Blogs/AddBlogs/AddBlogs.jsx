import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { useState } from 'react';
import { BsPersonFillAdd } from 'react-icons/bs';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import Swal from 'sweetalert2'
import { useQuery } from '@tanstack/react-query';
import BlogImagesSelectBox from './BlogImagesSelectBox/BlogImagesSelectBox';
import BASEURL from '../../../../Constants';
import Loader from '../../Shared/Loader/Loader';


const AddBlogs = () => {
    const [selectedImages, setSelectedImages] = useState([]);
    const [name, setName] = useState('');
    const [slag, setSlag] = useState('');
    const [status, setStatus] = useState(1);
    const { id } = useParams()
    const partnerId = localStorage.getItem("user_id")
    const hotelSlag = localStorage.getItem("hotel_slag")
    const hotelId = localStorage.getItem("hotelId")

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
        if (status == 1) {
            setStatus(0)
        }
        else {
            setStatus(1)
        }
        // console.log(status)
    }
    //=================================================================
    // <<<<<  Partner blogs category Data Recived function here  >>>>>>
    //=================================================================
    const { data: blogCategories = [], refetch, isLoading } = useQuery({
        queryKey: ['blogCategories'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/blog-categories`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization:  localStorage.getItem("token")
                    }
                }
            )
            return response.data;
        }
    })
    //=================================================================
    //      <<<<<  Partner blogs Create function here  >>>>>>
    //=================================================================
    const handleAddBlog = async (event) => {
        event.preventDefault()
        const form = event.target;
        const title = form.title.value;
        const caregory = form.category.value;
        const description = form.discription.value;
        const blogData = {
            title,
            slag,
            status,
            description,
            blog_category_id: caregory,
            created_by: "Partner",
            creator_id: partnerId,
            hotel_id: hotelId

        }
        // console.log(blogData)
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

            handlePostBlog(blogData, base64DataArray);
        } catch (error) {
            console.error("Error sending images:", error);
        }
    }

    const handlePostBlog = async (blogData, base64DataArray) => {
        try {
            // Use the base64DataArray directly in your roomData
            // const newBlogData = {
            //     ...blogData,
            //     images: base64DataArray,
            // };
            const formData = new FormData();
            if (selectedImages) {
            //   formData.append('images', selectedImages);
              selectedImages.forEach((base64String) => {
                formData.append('images', base64String); // Append base64 string of images
            });
             
            }
          formData.append('data', JSON.stringify(blogData));
          // console.log(formData)
            const response = await axios.post(`${BASEURL}/partner/blog`, formData,
                {
                    headers: {
                        Authorization:  localStorage.getItem("token")
                    }
                }
            )
            // refetch()

            Swal.fire(
                'Good job!',
                `${response.data.message}`,
                'success'
            )
            // form.reset("")
            // setSelectedImages([])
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
    if (isLoading) {
        return <Loader></Loader>
    }
    console.log(blogCategories)
    return (
        <div>
            <div className='bg-white lg:w-full mx-auto'>
                <div className="grid grid-cols-2 gap-5">
                    <div className="p-5">
                        <img src="https://cdn-icons-png.flaticon.com/512/6114/6114045.png" alt="" />
                    </div>
                    <form onSubmit={handleAddBlog} className='my-5'>
                        <div className="bg-white rounded-xl shadow-xl relative">
                            {/* <h5 className="add_h_d_heater font-bold py-3 p-5 bg-[#F9FAFD] text-gray-800 text-xl">Create a now property</h5> */}
                            <div className="input_container p-5">
                                <div className="">
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Category</span>
                                        </label>
                                        <select name='category' className="select select-sm  w-full input-bordered ">
                                            <option disabled selected>Blog Category</option>
                                            {
                                                blogCategories?.data &&
                                                <>
                                                    {
                                                        blogCategories?.data?.map((category, i) => {
                                                            return (
                                                                <option value={category?._id}>{category.title}</option>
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
                                        <input onChange={handleNameChange} name='title' type="text" placeholder="Write blog title" className="input input-sm input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Unique Slag</span>
                                        </label>
                                        <input
                                            defaultValue={name}
                                            onChange={handleSlagChange}
                                            name='slag' type="text" placeholder="Write blog slag" className="input input-sm   input-bordered w-full" />

                                        <label className="label">
                                            <span className="label-text text-green-500 ">{slag}</span>
                                        </label>
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Discription</span>
                                        </label>
                                        <textarea name='discription' className="textarea textarea-info" placeholder="Write blgo discription"></textarea>                                    </div>
                                </div>
                                <BlogImagesSelectBox selectedImages={selectedImages} setSelectedImages={setSelectedImages}></BlogImagesSelectBox>
                                <div className="form-control w-full pt-4">
                                    <label onClick={handleTitleHidden} className="cursor-pointer label flex items-center justify-start gap-3">
                                        <span className="label-text">Status</span>
                                        <input checked={status == 1} type="checkbox" className="checkbox checkbox-xs checkbox-primary" />
                                    </label>
                                </div>
                            </div>
                            <div className=" w-full flex justify-end top_border my-4 p-5">
                                <input className="profile_save_btn px-6 py-2" type="submit" value="Add Blog"></input>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddBlogs