import React, { useState } from 'react';
import { LuImagePlus } from 'react-icons/lu';
import { MdAddchart } from 'react-icons/md';
import { toast } from 'react-hot-toast';
import Swal from 'sweetalert2';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import BASEURL from '../../../../Constants';
import Loader from '../../Shared/Loader/Loader';
import SliderCard from '../../Promotion/SliderCard/SliderCard';
import { RiDeleteBin6Fill } from 'react-icons/ri';
import { LuClipboardEdit } from 'react-icons/lu';
import ConfirmationModal from '../../Shared/ConfirmationModal/ConfirmationModal';
import { MdDelete } from 'react-icons/md';
import { BiMessageSquareEdit } from 'react-icons/bi';
import { AiOutlineCloseCircle } from 'react-icons/ai';
import { MdAutoDelete } from 'react-icons/md';
import example from "../../../assets/accessibility/accessibility.png"

const PropertyAccessibility = () => {
    const [addActive, setAddActive] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [polityData, setPolityData] = useState("");
    const hotelId = localStorage.getItem("hotelId");
    const [activeIndex, setActiveIndex] = useState(null);
    const [deleteingPolicy, setdeleteingPolicy] = useState(null);
    const [editingFacilityItem, setEditingFacilityItem] = useState(null);
    // State to store the edited name for each facility item
    const [editedFacilityItemName, setEditedFacilityItemName] = useState({});
    const [itemInputValue, seIitemInputValue] = useState("");



    //=====================================================
    // <<<<<<<<< This code for policy Data Recived >>>>>>>>>>
    //=====================================================
    const { data: accessibility = [], refetch, isLoading } = useQuery({
        queryKey: ['accessibility'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/accessability/${hotelId}`,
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
    //=====================================================
    //    <<<<< This code for new polity add >>>>>
    //=====================================================
    const handleAddFacility = async (event) => {
        event.preventDefault();
        const form = event.target;
        const title = form.description.value;

        const data = {
            title
        }
        const postData = {
            hotel: hotelId,
            title
        }
        if (accessibility?.data?._id) {
            try {
                const response = await axios.patch(`${BASEURL}/partner/update-accessibility/title/${accessibility?.data?._id}`, data, {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                });
                refetch()
                form.reset("")
                toast.success(`${response.data.message}`)
                console.log(response);
                // return response;
            } catch (error) {
                console.log(error);
                console.log(error.response.data);
                toast.error(`${error.response.data.message}`)
                throw new Error(error.response.data.message);
            }
        } else {
            try {
                const response = await axios.post(`${BASEURL}/partner/accessibility/title`, postData, {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                });
                refetch()
                form.reset("")
                toast.success(`${response.data.message}`)
                console.log(response);
                // return response;
            } catch (error) {
                console.log(error);
                console.log(error.response.data);
                toast.error(`${error.response.data.message}`)
                throw new Error(error.response.data.message);
            }
        }
    }

    const handleAddAccessibilityItems = async (event) => {
        event.preventDefault();
        const form = event.target;
        const accessibilityItem = form.accessibility.value;

        const data = {
            description: accessibilityItem
        }
        try {
            const response = await axios.post(`${BASEURL}/partner/accessibility/description/${accessibility?.data?._id}`, data, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });
            refetch()
            form.reset("")
            toast.success(`${response.data.message}`)
            console.log(response);
            // return response;
        } catch (error) {
            console.log(error);
            console.log(error.response.data);
            toast.error(`${error.response.data.message}`)
            throw new Error(error.response.data.message);
        }
    }
   // =====================================================
  //         This code for Delete Facility Item
  // =====================================================
  const handleDeleteFacility = async (facility) => {
    try {
      const response = await axios.delete(`${BASEURL}/admin/delete-room-facility/${facility?._id}`,
        {
          headers: {
            Authorization:  localStorage.getItem("token")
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
  const handleFacilityItemDelete = async (item) => {

    try {
      const response = await axios.delete(`${BASEURL}/partner/delete-accessibility/${item?._id}`,
        {
          headers: {
            Authorization:  localStorage.getItem("token")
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
  //         This code for Edit Facility Item
  // =====================================================
  const handleFacilityItemEdit = async (item) => {
    const data = {
        description: itemInputValue
    }
    setEditingFacilityItem(null)
    try {
      const response = await axios.patch(`${BASEURL}/partner/update-accessibility/description/${item?._id}`,data, {
          headers: {
            Authorization:  localStorage.getItem("token")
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



    //   console.log(policyItems)
    //   if (isLoading) {
    //     return <Loader></Loader>
    //   }
    const paymentMathod = [
        {
            id: 1,
            mathod: "Bkash",
            name: "bkash",
            img: ""
        },
        {
            id: 1,
            mathod: "Bkash",
            name: "bkash",
            img: ""
        },
        {
            id: 1,
            mathod: "Bkash",
            name: "bkash",
            img: ""
        },
        {
            id: 1,
            mathod: "Bkash",
            name: "bkash",
            img: ""
        },
        {
            id: 1,
            mathod: "Bkash",
            name: "bkash",
            img: ""
        },
    ]
    return (
        <div className=' mt-1 lg:pb-20'>
            <div className="form bg-white w-full shadow-md rounded-md p-5">
                <h3 className='font-semibold text-xl my-5'>Hotel/ Property Accessibility</h3>
                <div className="w-full ">
                    <form onSubmit={handleAddFacility} className="flex items-end gap-10">
                        <div className="form-control w-full ">
                            <label className="label">
                                <span className="label-text text-md capitalize font-bold">Short description about accessibility</span>
                            </label>
                            <textarea name='description' defaultValue={accessibility?.data?.title} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write here"></textarea>
                        </div>
                        <div className="flex w-1/4 flex-col gap-2 mt-2 items-center justify-center">
                            <input type="submit" value="Save" className='company_inf_add_btn bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2]  w-full py-2 uppercase' />
                        </div>
                    </form>
                    <form onSubmit={handleAddAccessibilityItems} className="flex items-end gap-10">
                        <div className="form-control w-full ">
                            <label className="label">
                                <span className="label-text text-md capitalize font-bold">COMMON AREAS & ROOM <span className='font-normal text-xs'>(Your can add multiple accessibility)</span></span>
                            </label>
                            <div className="l">
                                {/* {
                            accessibility?.data?.description.map((item, i) => {
                                return(
                                    <ul key={i} className="list-disc ml-6">
                                        <li>{item.item}</li>
                                    </ul>
                                )
                            })
                            } */}
                                {accessibility?.data?.description.map((item, j) => {
                                    const isEditing = editingFacilityItem === item.id; // Use a unique identifier for each item
                                    return (
                                        <div key={j} className="flex items-center justify-between w-full list-disc ml-6">
                                            {isEditing ? (
                                                <input
                                                    className='input input-sm w-full'
                                                    type="text"
                                                    defaultValue={item.item}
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
                                                <li className="text-[16px]">{item.item}</li>
                                            )}
                                            <p className="flex items-center gap-2 text-gray-400">
                                                {isEditing ? (
                                                    <>
                                                        <button
                                                            onClick={() => handleFacilityItemEdit(item, editedFacilityItemName[item.id])}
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
                                                    onClick={() => handleFacilityItemDelete(item)}
                                                    className="cursor-pointer text-yellow-400"
                                                >
                                                    <MdDelete />
                                                </button>
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                            <input required name='accessibility' className="input input-bordered w-full input-sm mt-2" placeholder="Write here"></input>
                        </div>
                        <div className="flex w-1/4 flex-col gap-2 mt-2 items-center justify-center">
                            <input type="submit" value="Add" className='company_inf_add_btn bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2]  w-full py-2 uppercase' />
                        </div>
                    </form>
                </div>
            </div>
            <div className="ll">
            <h3 className='font-semibold text-xl mt-5'>Example UI</h3>
                <img className='w-full' src={example} alt="" />
            </div>
        </div>
    )
}

export default PropertyAccessibility