import React, { useState } from 'react'
import { ToastContainer, } from 'react-toastify';
import { IoIosAddCircleOutline } from 'react-icons/io';
import { handler } from 'daisyui';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import Swal from 'sweetalert2'
import { useQuery } from '@tanstack/react-query';
import Loader from '../../Shared/Loader/Loader';
import { MdDelete } from 'react-icons/md';
import { BiMessageSquareEdit } from 'react-icons/bi';
import { AiOutlineCloseCircle } from 'react-icons/ai';
import { MdAutoDelete } from 'react-icons/md';
import ConfirmationModal from '../../Shared/ConfirmationModal/ConfirmationModal';
import BASEURL from '../../../../Constants';
import example from "../../../assets/accessibility/impotent-info.png"
// import 'react-toastify/dist/ReactToastify.css';

const ImportentDocument = () => {
    const [openNewBox, setOpenNewBox] = useState(false);
    const [newFacilityItem, setNewFacilityItem] = useState('');
    const [deleteingFacility, setDeleteingFacility] = useState(null);
    // State to track the currently edited facility item
    const [editingFacilityItem, setEditingFacilityItem] = useState(null);
    // State to store the edited name for each facility item
    const [editedFacilityItemName, setEditedFacilityItemName] = useState({});
    const [itemInputValue, seIitemInputValue] = useState("");
    const hotelId = localStorage.getItem("hotelId")

    const handlerAddFacilityOpen = () => {
        setOpenNewBox(true)
    }
    const handlerAddFacilityClose = () => {
        setOpenNewBox(false)
    }
    //===========================================================
    //       <<<< Hotel facilities data fatching here >>>>
    //============================================================
    const { data: impotentInfo = [], refetch, isLoading } = useQuery({
        queryKey: ['hotel-impotent-info'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/information-hotel/${hotelId}`,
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
    //         This code for Create Facility And Items
    // =====================================================
    const handleCreateNearby = async (event) => {
        event.preventDefault()
        const form = event.target;
        const facilityName = form.title.value;
        const itemName = form.contains.value;

        const data = {
            hotel: hotelId,
            information_title: facilityName,
            information_items: [
                {
                    title: itemName
                }
            ]
        }
        try {
            const response = await axios.post(`${BASEURL}/partner/add-information`, data,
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

    // =====================================================
    //         This code for Create Facility Item 
    // =====================================================
    const handleAddInformationItem = async (nearby) => {
        const data = {
            information_id: nearby._id,
            title: newFacilityItem
        }
        try {
            const response = await axios.post(`${BASEURL}/partner/add-information-item`, data,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            refetch()
            toast.success(`${response.data.message}`)
            setNewFacilityItem("")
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
    //         This code for Delete Facility Item
    // =====================================================
    const handleDeleteInformation = async (nearby) => {
        try {
            const response = await axios.delete(`${BASEURL}/partner/delete-information/${nearby?._id}`,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            refetch()
            toast.success(`${response.data.message}`)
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
    //         This code for Delete Facility Item
    // =====================================================
    const handleNearbyItemDelete = async (item) => {
        // console.log(item._id)
        try {
            const response = await axios.delete(`${BASEURL}/partner/delete-information-item/${item?._id}`,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            refetch()
            toast.success(`${response.data.message}`)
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
            }
            );
            console.log(error.response.data)
            throw new Error(error.response.data);
        }
    }
    //<<<<<  This is confirm Modull Close function >>>>>
    const cencelModal = () => {
        setDeleteingFacility(null)
    };
    // =====================================================
    //         This code for Edit Facility Item
    // =====================================================
    const handleNearbyItemEdit = async (item) => {
        const data = {
            title: itemInputValue
        }
        setEditingFacilityItem(null)
        try {
            const response = await axios.patch(`${BASEURL}/partner/update-nearby-item/${item?._id}`, data, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            }
            )
            refetch()
            toast.success(`${response.data.message}`)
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

    //   if (isLoading) {
    //     return <Loader></Loader>
    //   }
    console.log("HOtelNearby:", impotentInfo)

    return (
        <div className="  mt-1">
            {
                !openNewBox ?
                    <label onClick={handlerAddFacilityOpen} htmlFor="my-modal-3" className="p-2 inline-block text-gray-400 font-semibold text-2xl cursor-pointer rounded-md shadow-xl m-2"><IoIosAddCircleOutline /></label>
                    :
                    <form onSubmit={handleCreateNearby} className='form flex bg-white flex-col gap-4 mb-2 w-full rounded-md shadow-md p-4'>
                        <div className="fild-container flex items-center">
                            <div className=" font-semibold  w-40 text-gray-600">Title :</div>
                            <div className="input-fild w-full">
                                <input name='title' type="text" placeholder="Type here" className="input-fild input-sm w-full" />
                            </div>
                        </div>
                        <div className="fild-container flex items-center">
                            <div className=" font-semibold  w-40 text-gray-600">Contains :</div>
                            <div className="input-fild w-full">
                                <input name='contains' type="text" placeholder="Type here" className="input-fild input-sm w-full" />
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
            <h5 className="add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-5  text-lg">impotent information</h5>
            <div className="facilities-container  justify-center grid grid-cols-1  mb-6 gap-3 mt-2">
                {impotentInfo?.data?.map((nearby, i) => {
                    return (
                        <div key={i} className="shadow-lg bg-white rounded-md pb-3">
                            <div className="bg-[#EDF2F9] add_f_d_heater flex items-center justify-between p-2 px-4">
                                <p className="font-bold text-sm mt-2">{nearby.information_title}</p>
                                <label
                                    onClick={() => setDeleteingFacility(nearby)}
                                    htmlFor="confirmation-modal"
                                    className="cursor-pointer text-blue-400 hover:text-red-400 mt-2"
                                >
                                    <MdAutoDelete />
                                </label>
                            </div>
                            <div className="p-4 facility-item-card flex flex-col gap-3">
                                {nearby?.information_items?.map((item, j) => {
                                    const isEditing = editingFacilityItem === item.id; // Use a unique identifier for each item
                                    return (
                                        <div key={j} className="flex items-center justify-between w-full">
                                            {isEditing ? (
                                                <input
                                                    className='input input-xs'
                                                    type="text"
                                                    defaultValue={item.title}
                                                    // value={editedFacilityItemName[item.id] || item.name }
                                                    onChange={(e) => {
                                                        seIitemInputValue(e.target.value)
                                                        setEditedFacilityItemName({
                                                            ...editedFacilityItemName,
                                                            [item.id]: e.target.value,


                                                        })
                                                    }
                                                    }
                                                />
                                            ) : (
                                                <span className="text-[16px]">{item.title}</span>
                                            )}
                                            <p className="flex items-center gap-2 text-gray-400">
                                                {isEditing ? (
                                                    <>
                                                        <button
                                                            onClick={() => handleNearbyItemEdit(item, editedFacilityItemName[item.id])}
                                                            className="cursor-pointer bg-green-400 text-white rounded-sm transition btn-outline btn-xs "
                                                        >
                                                            Save
                                                        </button>
                                                        <button
                                                            onClick={() => setEditingFacilityItem(null)}
                                                            className="cursor-pointer text-red-400"
                                                        >
                                                            <AiOutlineCloseCircle />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <button
                                                        onClick={() => setEditingFacilityItem(item.id)}
                                                        className="cursor-pointer text-green-400"
                                                    >
                                                        <BiMessageSquareEdit />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleNearbyItemDelete(item)}
                                                    className="cursor-pointer text-yellow-400"
                                                >
                                                    <MdDelete />
                                                </button>
                                            </p>
                                        </div>
                                    );
                                })}
                                <div className="relative">
                                    <input
                                        value={newFacilityItem}
                                        onChange={(e) => setNewFacilityItem(e.target.value)}
                                        name="facility"
                                        type="text"
                                        placeholder="location name"
                                        className="input input-xs input-bordered outline-none f_input w-full pr-16"
                                    />
                                    <button
                                        onClick={() => handleAddInformationItem(nearby)}
                                        className="bg-blue-300 input-xs absolute top-0 right-0 f_btn rounded-l-none cursor-pointer"
                                    >
                                        Create
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            {
                deleteingFacility && <ConfirmationModal
                    title={`Are you sure you want to delete?`}
                    message={`If you delete ${deleteingFacility?.title} Facility. It cannot be undon`}
                    closeModal={cencelModal}
                    successAction={handleDeleteInformation}
                    successButton={`Delete`}
                    modalData={deleteingFacility}
                ></ConfirmationModal>
            }
              <div className="ll">
            <h3 className='font-semibold text-xl mt-5'>Example UI</h3>
                <img className='w-full' src={example} alt="" />
            </div>
        </div>
    )
}

export default ImportentDocument