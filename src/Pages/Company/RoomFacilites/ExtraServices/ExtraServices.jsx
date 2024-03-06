import React, { useState } from 'react'

import { IoIosAddCircleOutline } from 'react-icons/io';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import Swal from 'sweetalert2';
import { useQuery } from '@tanstack/react-query';
import BASEURL from '../../../../../Constants';

const ExtraServices = () => {
    const [openNewBox, setOpenNewBox] = useState(false);
    const [editIndex, setEditIndex] = useState(null); // Track which service item is being edited
    const [services, setServices] = useState([]
    );
    const hotelId = localStorage.getItem("hotelId")
    const handlerAddFacilityOpen = () => {
        setOpenNewBox(true)
    }
    const handlerAddFacilityClose = () => {
        setOpenNewBox(false)
    }
    // Function to open edit form
    const handleEdit = (index) => {
        setEditIndex(index);
    };

    // Function to close edit form
    const handleEditClose = () => {
        setEditIndex(null);
    };
    //===========================================================
    //       <<<< Single Hotel facilities data fatching here >>>>
    //============================================================
    const { data: extraServices = [], refetch } = useQuery({
        queryKey: ['extra-services'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/service/${hotelId}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            return response.data;
        }
    })
    // =====================================================
    //         This code for Create New Facility And Items
    // =====================================================
    const handleCreateService = async (event) => {
        event.preventDefault()
        const form = event.target;
        const name = form.name.value;
        const price = form.price.value;

        const data = {
            hotel: hotelId,
            title: name,
            price: price
        }
        try {
            const response = await axios.post(`${BASEURL}/partner/service`, data,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            refetch()
            Swal.fire(
                'Good job!',
                `${response.data.message}`,
                'success'
            )
            setOpenNewBox(false)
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


    // Function to handle submission of edit form
    const handleEditSubmit = async (event, index, item) => {
        event.preventDefault();
        const form = event.target;
        const updatedName = form.name.value;
        const updatedPrice = form.price.value;
        const data = {
            title: updatedName,
            price: updatedPrice
        }
        try {
            const response = await axios.patch(`${BASEURL}/partner/service/${item?._id}`, data,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            refetch()
            Swal.fire(
                'Good job!',
                `${response.data.message}`,
                'success'
            )
            setOpenNewBox(false)

            // Close the edit form
            handleEditClose();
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
    // Function to handle submission of edit form
    const handleDeleteService = async (item) => {
        // console.log(item)
        try {
            const response = await axios.delete(`${BASEURL}/partner/service/${item?._id}`,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            refetch()
            Swal.fire(
                'Good job!',
                `${response.data.message}`,
                'success'
            )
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
            throw new Error(error.response.data);
        }
    };

    return (
        <div className="extra_services mb-2 p-5">
            {
                !openNewBox ?
                    <label onClick={handlerAddFacilityOpen} htmlFor="my-modal-3" className="p-1 inline-block text-gray-400 font-semibold text-2xl cursor-pointer rounded-md shadow-xl m-1"><IoIosAddCircleOutline /></label>
                    :
                    <form onSubmit={handleCreateService} className='form flex flex-col gap-4 m-4 w-96 rounded-md shadow-md p-4'>
                        <div className="fild-container flex items-center">
                            <div className=" font-semibold  w-40 text-gray-600">Service name:</div>
                            <div className="input-fild w-full">
                                <input required name='name' type="text" placeholder="Type here" className="input-fild input-sm w-full" />
                            </div>
                        </div>
                        <div className="fild-container flex items-center">
                            <div className=" font-semibold  w-40 text-gray-600"> Price:</div>
                            <div className="input-fild w-full">
                                <input required name='price' type="number" placeholder="200" className="input-fild input-sm w-full" />
                            </div>
                        </div>
                        <div className="fild-container flex items-center">
                            <div className=" font-semibold  w-40 text-gray-600"></div>
                            <div className=" flex items-center justify-end gap-5 w-full mb-5">
                                <button onClick={handlerAddFacilityClose} className='btn btn-xs btn-warning btn-outline'>Close</button>
                                <input type='submit' value="Create" className="btn btn-xs btn-primary  transition text-white font-bold " />
                            </div>
                        </div>
                    </form>
            }
            <h4 className="text-[#1A1B1A] font-semibold py-2">Extra Services</h4>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 p-2 bg-[#D5F1F1]">
                {extraServices?.data?.map((item, index) => (
                    <div key={index} className="flex relative text-sm flex-col items-center justify-start gap-2 bg-white p-3">
                        <label className="flex flex-col gap-1">
                            <span className="text-sm text-center font-semibold text-black">{item.title}</span>
                            <span className="text-sm text-center font-bold text-black">BDT {item.price}</span>
                            <p className='flex items-center gap-3'>
                                <button type="button" className='btn btn-xs btn-warning text-white' onClick={() => handleEdit(index)}>Edit</button>
                                <button onClick={() => handleDeleteService(item)} type="button" className='btn btn-xs text-white'>Delete</button>
                            </p>
                        </label>
                        {/* Conditionally render edit form */}
                        {editIndex === index && (
                            <form onSubmit={(event) => handleEditSubmit(event, index, item)} className='form absolute top-0 left-0 bg-green-200 text-xs flex flex-col gap-1  w-full rounded-md shadow p-2'>
                                <div className="">
                                    <span className=" text-gray-600">Service name:</span>
                                    <input name='name' type="text" defaultValue={item.title} className="input rounded-none input-xs w-full" />
                                </div>
                                <div className="">
                                    <span className=" text-gray-600"> Price:</span>
                                    <input name='price' type="number" defaultValue={item.price} className="input rounded-none input-xs w-full" />
                                </div>
                                <div className="fild-container flex items-center">
                                    <div className="w-full my-2">
                                        <button type="button" onClick={handleEditClose} className='btn btn-xs btn-warning btn-outline'>Cancel</button>
                                        <input type='submit' value="Save" className="btn btn-xs btn-primary transition text-white font-bold ml-2" />
                                    </div>
                                </div>
                            </form>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ExtraServices