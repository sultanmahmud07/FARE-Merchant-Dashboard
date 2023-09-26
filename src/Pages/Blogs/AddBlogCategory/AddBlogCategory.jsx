import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { useState } from 'react';
import { BsPersonFillAdd } from 'react-icons/bs';
import { FiEdit } from 'react-icons/fi';
import { MdDeleteSweep } from 'react-icons/md';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import Swal from 'sweetalert2'
import Loader from '../../Shared/Loader/Loader';
import BASEURL from '../../../../Constants';
import ConfirmationModal from '../../Shared/ConfirmationModal/ConfirmationModal';


const AddBlogCategory = () => {
    const [categoryName, setCategoryName] = useState('');
    const [deleteingCategory, setDeleteingCategory] = useState(null);
    const [editingCategory, setEditingCategory] = useState(null);
    const [editedCategoryName, setEditedCategoryName] = useState('');
    //=====================================================
    //  <<<<<  This is Blog Data Delete function >>>>>>>>>
    //=====================================================
    const handleEditClick = (category) => {
        setEditingCategory(category);
        setEditedCategoryName(category.name);
    };

    const handleUpdateCategory = async () => {
        const data = {
            name:editedCategoryName
        }
        console.log(data)
        try {
            const response = await axios.put(`${BASEURL}/partner/partner-blog-category/${editingCategory.id}`, data,
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            )
            toast.success(`${response.data.msg}`)
            refetch()
            setEditedCategoryName("")
            setEditingCategory(null);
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
        
    };



    //=================================================================
    // <<<<<  Partner blogs category Data Recived function here  >>>>>>
    //=================================================================
    const { data: blogCategories = [], refetch, isLoading } = useQuery({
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

    //=================================================================
    // <<<<<  Partner blogs category create function here  >>>>>>
    //=================================================================
    const handleAddBlogCategory = async (event) => {
        event.preventDefault()
        const form = event.target;
        const data = {
            name: categoryName
        }
        try {
            const response = await axios.post(`${BASEURL}/partner/partner-blog-category`, data,
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            )
            refetch()
            form.reset("")
            toast.success(`${response.data.msg}`)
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
    //=====================================================
    //  <<<<<  This is Blog Data Delete function >>>>>>>>>
    //=====================================================
    const handleCategoryDelete = async (category) => {
        try {
            const response = await axios.delete(`${BASEURL}/partner/partner-blog-category/${category.id}`, {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token")
                }
            });

            toast.success(`${response.data.msg}`)
            console.log(response.data);
            refetch()
            setDeleteingCategory(null)
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            throw new Error(error?.response?.data?.message);
        }
    }
    //  <<<<<  This is Modull Close function >>>>>>>>>>>>>>>>>>
    const cencelModal = () => {
        setDeleteingCategory(null)
    };

    if (isLoading) {
        return <Loader></Loader>
    }
    // console.log(blogCategories)
    return (
        <div>
            <div className='bg-white lg:w-full mx-auto'>
                <div className="grid grid-cols-2 gap-5">
                    <div className="p-5">
                        <img src="https://cdn-icons-png.flaticon.com/512/6114/6114045.png" alt="" />
                    </div>
                    <div className="right-side">
                        <form onSubmit={handleAddBlogCategory} className=''>
                            <div className="bg-white rounded-xl shadow-xl relative p-4">
                                {/* <h5 className="add_h_d_heater font-bold py-3 p-5 bg-[#F9FAFD] text-gray-800 text-xl">Create a now property</h5> */}
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Category Name:</span>
                                    </label>
                                    <input onChange={(e) => setCategoryName(e.target.value)} name='title' type="text" placeholder="write category name" className="input input-sm input-bordered w-full" />
                                </div>
                                <div className=" w-full flex justify-end  mt-4">
                                    <input className="profile_save_btn px-6 py-2" type="submit" value="Create"></input>
                                </div>
                            </div>
                        </form>
                        <div className="list">
                            <h2 className=' font-semibold my-3'>Category list</h2>
                            <div className="list-container flex flex-col gap-3">
                                {
                                    blogCategories &&
                                    <>
                                        {blogCategories.map((category, i) => (
                                            <div className="category flex items-center justify-between p-2 px-3 bg-white shadow-md rounded" key={category.id}>
                                                {editingCategory === category ? (
                                                    <>
                                                        <input
                                                            type="text"
                                                            value={editedCategoryName}
                                                            onChange={(e) => setEditedCategoryName(e.target.value)}
                                                            className="w-full input  input-sm"
                                                        />
                                                        <div className="flex w-32 items-center justify-around">
                                                            <button
                                                                type='button'
                                                                id="editCategory"
                                                                className="font-bold btn btn-xs btn-primary cursor-pointer"
                                                                onClick={handleUpdateCategory}
                                                            >
                                                                Save
                                                            </button>
                                                            <label
                                                                onClick={() => setDeleteingCategory(category)}
                                                                htmlFor="confirmation-modal"
                                                                className="text-xl cursor-pointer text-gray-400 hover:text-red-400"
                                                            >
                                                                <MdDeleteSweep />
                                                            </label>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <>
                                                        <h4 id="categoryName" className="w-full">
                                                            {category.name}
                                                        </h4>
                                                        <div className="flex w-32 items-center justify-around">
                                                            <span
                                                                id="editCategory"
                                                                className="font-bold hover:text-blue-500 cursor-pointer"
                                                                onClick={() => handleEditClick(category)}
                                                            >
                                                                <FiEdit/>
                                                            </span>
                                                            <label
                                                                onClick={() => setDeleteingCategory(category)}
                                                                htmlFor="confirmation-modal"
                                                                className="text-xl cursor-pointer text-gray-400 hover:text-red-400"
                                                            >
                                                                <MdDeleteSweep />
                                                            </label>
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                        ))}
                                    </>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {
                deleteingCategory && <ConfirmationModal
                    title={`Are you sure you want to delete?`}
                    message={`If you delete ${deleteingCategory?.name}. It cannot be undon`}
                    closeModal={cencelModal}
                    successAction={handleCategoryDelete}
                    successButton={`Delete`}
                    modalData={deleteingCategory}
                ></ConfirmationModal>
            }
        </div>
    )
}

export default AddBlogCategory