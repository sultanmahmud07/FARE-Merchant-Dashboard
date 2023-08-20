import React from 'react'
import ImageChangeBox from './ImageChangeBox/ImageChangeBox'
import ManageFacilites from './ManageFacilites/ManageFacilites'
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import ConfirmationModal from '../Shared/ConfirmationModal/ConfirmationModal';
import BASEURL from '../../../Constants';

const ManageRoom = ({ roomInfo, categoryData }) => {
    const [deleteingRoom, setDeleteingRoom] = useState(null);
    const { title, adult, available, room_image, room_facility, child, discount, food_package, id, language, order, parking, price, room_category_id, size, smoking, status, images, room_size } = roomInfo;
// console.log(categoryData)
// console.log(roomInfo)
    const handleAddToNewRoom = (event) => {
        event.preventDefault()
    }

//  <<<<<  This is Room Data Delete function >>>>>>>>>>>>>>>>>>
    const handleDeleteRoom = async (roomInfo) => {
        try {
            const response = await axios.delete(`${BASEURL}/partner/partner-room-details/${roomInfo?.id}`, {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token")
                }
            });

            toast.success(`${response.data.msg}`)
            console.log(response.data);
            setDeleteingRoom(null)
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            throw new Error(error?.response?.data?.message);
        }
    }
    
//  <<<<<  This is Modull Close function >>>>>>>>>>>>>>>>>>
    const cencelModal = () => {
        setDeleteingRoom(null)
    };


    // console.log(roomInfo)
    // if(isLoading) {
    //     return <Loader></Loader>
    //   }
    return (
        <div>
            <div className="mb-16 p">
                <form>
                    <div className='flex justify-end'>
                        {/* <button onClick={handleDeleteRoom} type='button' className='btn btn-xs btn-error btn-outline'>Remove Room</button> */}
                        <label onClick={() => setDeleteingRoom(roomInfo)} htmlFor="confirmation-modal" className='btn btn-xs btn-error btn-outline'>Remove Room</label>
                    </div>
                    <div className=" w-full bg-white shadow rounded-xl my-4">
                        <h3 className="px-5 py-2 add_h_d_heater bg-[#EDF2F9]"><span className="text-xs text-gray-700 font-semibold">This is the name guests will see on the Fare.com website</span></h3>
                        <div className="px-5 pb-5">
                            <label className="label font-bold justify-start items-center gap-6">
                                <span className="label-text">Hotel Title</span>
                            </label>
                            <input name="title" value={title} type="text" placeholder="Enter room title name" className="input input-sm   input-bordered  p-2 w-full h-full " />
                        </div>
                    </div>
                    <div className="input-container grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div className="bg-white shadow-xl rounded-xl relative">
                            <h5 className="add_h_d_heater font-bold py-3 p-5 bg-[#EDF2F9] text-xl">Room Details</h5>
                            <div className="input_container p-5">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 ">
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Room type</span>
                                        </label>
                                        <input type="text" value={categoryData.name} readOnly placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Room size (Optional)</span>
                                        </label>
                                        <input type="text" value={size} placeholder="Square feet" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text"> Foods</span>
                                        </label>
                                        <select className="select font-normal w-full select-sm input-bordered max-w-xs">
                                            <option>Breakfast Included</option>
                                            <option>Dinner Included</option>

                                        </select>
                                    </div>
                                    <div className="form-control  w-full">
                                        <label className="label">
                                            <span className="label-text">Smoking policy</span>
                                        </label>
                                        <select className="select font-normal w-full select-sm input-bordered max-w-xs">
                                            <option>Non-Smoking Room</option>
                                            <option>Allow-Smoking Room</option>

                                        </select>
                                    </div>
                                    <div className="form-control  w-full">
                                        <label className="label">
                                            <span className="label-text">Languages Spken</span>

                                        </label>
                                        <select className="select font-normal w-full select-sm input-bordered max-w-xs">
                                            <option>Bangla</option>
                                            <option>English</option>
                                            <option>Urdu</option>
                                            <option>Any language</option>

                                        </select>
                                        <span className="label-text text-xs font-normal text-gray-500">(What languages do you or your staff speak?)</span>
                                    </div>
                                    <div className="form-control  w-full">
                                        <label className="label">
                                            <span className="label-text">Parking</span>
                                        </label>
                                        <select className="select font-normal w-full select-sm input-bordered max-w-xs">
                                            <option>Yes</option>
                                            <option>No</option>

                                        </select>
                                        <span className="label-text text-xs font-normal text-gray-500">(Is parking available to guests?)</span>
                                    </div>
                                    <div className="form-control  w-full">
                                        <label className="label">
                                            <span className="label-text">Extra bed</span>
                                        </label>
                                        <select className="select font-normal w-full select-sm input-bordered max-w-xs">
                                            <option selected>Yes</option>
                                            <option>No</option>

                                        </select>
                                        <span className="label-text text-xs font-normal text-gray-500">(Can you provide extras beds?)</span>
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Aduls</span>
                                        </label>
                                        <input type="text" value={adult} placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Children</span>
                                        </label>
                                        <input type="text" value={child} placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Base price per night</span>
                                        </label>
                                        <input type="text" value={price} placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Offer Price</span>
                                        </label>
                                        <input type="text" value={discount} placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                </div>
                                {/* upload image input fild */}
                                <div className="grid grid-cols-3 gap-3 mt-3">
                                    {
                                        room_image?.map(images => <img src={images.image} alt="" />)
                                    }

                                </div>
                                <ImageChangeBox images={images}></ImageChangeBox>
                            </div>
                            <div className="  w-full flex justify-center items-center left-0">
                                <input onSubmit={handleAddToNewRoom} className="w-11/12  create_room_btn font-bold " type="submit" value="Modify  Room"></input>
                            </div>
                        </div>
                        <ManageFacilites room_facility={room_facility}></ManageFacilites>
                    </div>
                </form>
            </div>
            {
                deleteingRoom && <ConfirmationModal
                    title={`Are you sure you want to delete?`}
                    message={`If you delete ${deleteingRoom?.title}. It cannot be undon`}
                    closeModal={cencelModal}
                    successAction={handleDeleteRoom}
                    successButton={`Delete`}
                    modalData={deleteingRoom}
                ></ConfirmationModal>
            }
        </div>
    )
}

export default ManageRoom;