import React, { useState } from 'react'
import { ToastContainer, } from 'react-toastify';
import { IoIosAddCircleOutline } from 'react-icons/io';
import { handler } from 'daisyui';
import BASEURL from '../../../../Constants';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import Swal from 'sweetalert2'
import { useQuery } from '@tanstack/react-query';
import Loader from '../../Shared/Loader/Loader';
import { MdDelete } from 'react-icons/md';
import { BsCheckCircleFill } from 'react-icons/bs';
import { GrPowerReset } from 'react-icons/gr';
import { MdAutoDelete } from 'react-icons/md';
import ConfirmationModal from '../../Shared/ConfirmationModal/ConfirmationModal';
// import 'react-toastify/dist/ReactToastify.css';

const FacilitesForHotel = () => {
    const [selectedFacilities, setSelectedFacilities] = useState([]);
    const [selectedPopulerFacilities, setSelectedPopulerFacilities] = useState([]);
    const [openNewBox, setOpenNewBox] = useState(false);
    const [resetingFacilities, setResetingFacilities] = useState(null);


    const hotelId = localStorage.getItem("hotelId")
    //<<<<<  This is confirm Modull Close function >>>>>
    const cencelModal = () => {
        setResetingFacilities(null)
    };
    const handlerAddFacilityOpen = () => {
        setOpenNewBox(true)
    }
    const handlerAddFacilityClose = () => {
        setOpenNewBox(false)
    }
    //===========================================================
    //       <<<< Globle Hotel facilities data fatching here >>>>
    //============================================================
    const { data: hotelFacilites = [], refetch, isLoading } = useQuery({
        queryKey: ['hotel-facilites'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/hotel-facilities`,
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
    //===========================================================
    //       <<<< Single Hotel facilities data fatching here >>>>
    //============================================================
    const { data: isHotelFacilites = [], refetch: isRefetch } = useQuery({
        queryKey: ['is-hotel-facilites'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/selected-facilities/${hotelId}`,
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
    // console.log("isHotelFacilites:", isHotelFacilites)


    // =====================================================
    //         This code for Create New Facility And Items
    // =====================================================
    const handleCreateFacility = async (event) => {
        event.preventDefault()
        const form = event.target;
        const facilityName = form.facilityName.value;
        const itemName = form.facilityItem.value;

        const data = {
            type: "room",
            facility_title: facilityName,
            item_name: itemName
        }
        Swal.fire(
            'Good job!',
            `${"hello"}`,
            'success'
        )
        // try {
        //   const response = await axios.post(`${BASEURL}/admin/admin-facility`, data,
        //     {
        //       headers: {
        //         Authorization:  localStorage.getItem("token")
        //       }
        //     }
        //   )
        //   refetch()
        //   Swal.fire(
        //     'Good job!',
        //     `${response.data.message}`,
        //     'success'
        //   )
        //   setOpenNewBox(false)
        //   console.log(response.data)
        //   return response.data;
        // }
        // catch (error) {
        //   toast.error(`${error.response.data.message}`, {
        //     position: "top-center",
        //     autoClose: 5000,
        //     hideProgressBar: false,
        //     closeOnClick: true,
        //     pauseOnHover: true,
        //     draggable: true,
        //     progress: undefined,
        //     theme: "light",
        //   });
        //   console.log(error.response.data)
        //   throw new Error(error.response.data);
        // }


    }

    // =====================================================
    //  <<<<<<<<< This code for Facilites Data select  >>>>>>>>
    // =====================================================
    const handleFacilityAdd = (item) => {
        const { name, } = item;
        // console.log(item)

        // Check if the selected item already exists in selectedFacilities
        const isItemAlreadySelected = selectedFacilities.some(
            (facility) =>
                facility.facility_item === name
        );

        if (!isItemAlreadySelected) {
            const newSelectedFacilities = [
                ...selectedFacilities,
                { facility_item: name },
            ];
            setSelectedFacilities(newSelectedFacilities);
        }
    };
    // =====================================================
    //    <<<<< This code for Hotel Facilites Save  >>>>>
    // =====================================================
    const handleFacilitesSave = async () => {
        try {
            const response = await axios.post(`${BASEURL}/partner/add-hotel-facility/${hotelId}`, selectedFacilities,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            isRefetch()
            refetch()
            Swal.fire(
                'Good job!',
                `${response.data.message}`,
                'success'
            )
            setSelectedFacilities([])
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

    // =====================================================
    //    <<<<< This code for Hotel Facilites Delete  >>>>>
    // =====================================================
    const handleDeleteFacilities = async (hotelFacilites) => {
        // console.log(hotelFacilites)
        try {
            const response = await axios.delete(`${BASEURL}/partner/delete-selected-facilities/${hotelId}`, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });

            toast.success(`${response.data.message}`)
            console.log(response.data);
            isRefetch()
            setResetingFacilities(null)
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            throw new Error(error?.response?.data?.message);
        }
    }

    const alreadyFacilityItemIds = isHotelFacilites?.data?.map(item => item.facility_item);
    const facilityItemIds = alreadyFacilityItemIds;

    const populerAminities = [
        {
            id: 1,
            name: "Pool",
        },
        {
            id: 2,
            name: "Breakfast",
        },
        {
            id: 3,
            name: "Free WiFi",
        },
        {
            id: 4,
            name: "Parking",
        },
        {
            id: 5,
            name: "Restaurant",
        },
        {
            id: 6,
            name: "SPA",

        },
        {
            id: 7,
            name: "Bar",

        },
        {
            id: 8,
            name: "Laundry",

        },
        {
            id: 9,
            name: "Housekeeping",

        },
        {
            id: 10,
            name: "Air conditioning",

        },
        {
            id: 11,
            name: "Business center",

        },
        {
            id: 12,
            name: "24/7 front desk",

        },
    ]
    const handlePopulerFacilityAdd = (item) => {
        const { id, name } = item;
        // console.log(item)

        // Check if the selected item already exists in selectedFacilities
        const isItemAlreadySelected = selectedPopulerFacilities.some(
            (facility) =>
                facility.name === name
        );

        if (!isItemAlreadySelected) {
            const newSelectedFacilities = [
                ...selectedPopulerFacilities,
                { id: id, name: name },
            ];
            setSelectedPopulerFacilities(newSelectedFacilities);
        }
    };
       // =====================================================
    //    <<<<< This code for Hotel Facilites Save  >>>>>
    // =====================================================
    const handlePopulerFacilitesSave = async () => {
        try {
            const response = await axios.post(`${BASEURL}/partner/add-hfacility/${hotelId}`, selectedPopulerFacilities,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            isRefetch()
            refetch()
            Swal.fire(
                'Good job!',
                `${response.data.message}`,
                'success'
            )
            setSelectedFacilities([])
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
    if (isLoading) {
        return <Loader></Loader>
    }

    // console.log("HotelFacilites:", selectedPopulerFacilities)
    return (
        <div className="bg-white shadow-xl rounded-xl mt-1">
            <div className="flex justify-between">
                {
                    !openNewBox ?
                        <label onClick={handlerAddFacilityOpen} htmlFor="my-modal-3" className="p-1 inline-block text-gray-400 font-semibold text-2xl cursor-pointer rounded-md shadow-xl m-3"><IoIosAddCircleOutline /></label>
                        :
                        <form onSubmit={handleCreateFacility} className='form flex flex-col gap-4 m-4 w-96 rounded-md shadow-md p-4'>
                            <div className="fild-container flex items-center">
                                <div className=" font-semibold  w-40 text-gray-600">Facility Name:</div>
                                <div className="input-fild w-full">
                                    <input name='facilityName' type="text" placeholder="Type here" className="input-fild input-sm w-full" />
                                </div>
                            </div>
                            <div className="fild-container flex items-center">
                                <div className=" font-semibold  w-40 text-gray-600">Facility Item:</div>
                                <div className="input-fild w-full">
                                    <input name='facilityItem' type="text" placeholder="Type here" className="input-fild input-sm w-full" />
                                </div>
                            </div>
                            <div className="fild-container flex items-center">
                                <div className=" font-semibold  w-40 text-gray-600"></div>
                                <div className=" flex items-center justify-end gap-5 w-full mb-5">
                                    <button onClick={handlerAddFacilityClose} className='btn btn-xs btn-warning btn-outline'>Close</button>
                                    <input type='submit' value="Request" className="btn btn-xs btn-primary  transition text-white font-bold " />
                                </div>
                            </div>
                        </form>
                }
                {/* <span className='text-warning cursor-pointer m-3 mr-5 hover:text-red-600 flex items-center gap-1'><GrPowerReset/> Reset</span> */}
                <label onClick={() => setResetingFacilities(hotelFacilites)} htmlFor="confirmation-modal" className='text-warning cursor-pointer m-3 mr-5 hover:text-red-600 flex items-center gap-1'><GrPowerReset /> Reset</label>
            </div>
            <h5 className="add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-5 uppercase text-lg">Select Property Amenities</h5>
            <div className="aminities mb-2 p-5">
                <h4 className="text-[#1A1B1A] font-semibold py-2">Popular Amenities</h4>
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 p-2 bg-[#D5F1F1]">
                    {
                        populerAminities.map((item, i) => {
                            return (
                                <div key={i} className="flex  text-sm flex-col items-center justify-start gap-2 bg-white p-3 ">
                                    <label onClick={() => handlePopulerFacilityAdd(item)} className="cursor-pointer label gap-4">
                                        <span className="text-sm text-black">{item.name}</span>
                                        <input type="checkbox" checked className="checkbox checkbox-success checkbox-xs" />
                                    </label>
                                </div>
                            )
                        })
                    }
                </div>
                <div className="button-tag flex items-center justify-center mt-5">
                    <button disabled onClick={handlePopulerFacilitesSave} className='btn bg-blue-500 hover:bg-blue-700 text-white btn-sm border-none'>Save Now</button>
                </div>
            </div>
            <div className="facilities-container justify-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-6 gap-8 p-5">
                {hotelFacilites?.data?.map((facility, i) => {
                    return (
                        <div key={i} className="shadow-lg p-2  rounded-md">
                            <p className="font-bold text-sm py-2">{facility.facility_title}</p>
                            <div className="facility-item-card">
                                {
                                    facility.facility_items.map((item, i) => {
                                        // console.log("all id:", item)
                                        const isFacilityInRoom = facilityItemIds?.includes(item?.name);
                                        return (
                                            <div key={i} className="form-cont flex items-center justify-between w-full">
                                                <label onClick={() => handleFacilityAdd(item)} className="cursor-pointer justify-start gap-3 label">
                                                    <input type="checkbox" defaultChecked={isFacilityInRoom} className="toggle toggle-xs toggle-primary" />
                                                    <span className="label-text">{item.name}</span>
                                                </label>
                                                <span className='text-[8px] pr-2 text-green-500'>{isFacilityInRoom && <BsCheckCircleFill />}</span>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        </div>
                    );
                })}
                <div className="button-tag flex items-center justify-center">
                    <button onClick={handleFacilitesSave} className='btn bg-blue-500 hover:bg-blue-700 text-white btn-sm border-none'>Save Now</button>
                </div>
            </div>
            {
                resetingFacilities && <ConfirmationModal
                    title={`Are you sure you want to Reset?`}
                    message={`If you delete your property previous facilites. It cannot be undon`}
                    closeModal={cencelModal}
                    successAction={handleDeleteFacilities}
                    successButton={`Reset All`}
                    modalData={resetingFacilities}
                ></ConfirmationModal>
            }
        </div>
    )
}

export default FacilitesForHotel