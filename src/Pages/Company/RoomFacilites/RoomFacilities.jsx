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
import ExtraServices from './ExtraServices/ExtraServices';
// import 'react-toastify/dist/ReactToastify.css';

const PropertyRoomFacilities = () => {
    const [selectedFacilities, setSelectedFacilities] = useState([]);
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
            const response = await axios.get(`${BASEURL}/partner/room-facilities`,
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
            const response = await axios.get(`${BASEURL}/partner/selected-room-facilities-hotel/${hotelId}`,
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
    // console.log(selectedFacilities)
    // const handleFacilityAdd = (item) => {
    //     const { name, _id, hotelFacility_id } = item;
    //     console.log(item)

    //     // Check if the selected item already exists in selectedFacilities
    //     const isItemAlreadySelected = selectedFacilities.some(
    //         (facility) =>
    //             facility.facility_item_id === _id && facility.hotelFacility_id === hotelFacility_id
    //     );

    //     if (!isItemAlreadySelected) {
    //         const newSelectedFacilities = [
    //             ...selectedFacilities,
    //             { facility_item_id: _id, hotelFacility_id },
    //         ];
    //         setSelectedFacilities(newSelectedFacilities);
    //     }
    // };
    // =====================================================
    //    <<<<< This code for Hotel Facilites Save  >>>>>
    // =====================================================
    const handleFacilitesSave = async () => {
        try {
            const response = await axios.post(`${BASEURL}/partner/add-room-facility-hotel/${hotelId}`, selectedFacilities,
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
            const response = await axios.delete(`${BASEURL}/partner/delete-room-facilities-hotel/${hotelId}`, {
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

    if (isLoading) {
        return <Loader></Loader>
    }
    console.log("HotelFacilites:", facilityItemIds)
    return (
        <div className="bg-white shadow-xl rounded-xl mt-1">
            {/* <d  */}
            <h5 className="add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-5 uppercase  text-lg">Select Room Amenities</h5>
            <ExtraServices></ExtraServices>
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

export default PropertyRoomFacilities