import React from 'react'
import ImageChangeBox from './ImageChangeBox/ImageChangeBox'
import ManageFacilites from './ManageFacilites/ManageFacilites'
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { MdDeleteSweep } from 'react-icons/md';
import axios from 'axios';
import { IoIosCloseCircleOutline } from 'react-icons/io';
import ConfirmationModal from '../Shared/ConfirmationModal/ConfirmationModal';
import BASEURL from '../../../Constants';
import NewFacilitiesSelected from './NowFacilitiesSelected/NewFacilitiesSelected';
import { useEffect } from 'react';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { Bars, Dna, FallingLines, Puff, Radio } from 'react-loader-spinner'

const ManageRoom = ({ roomInfo, categoryData, roomId, sendCategory, ModifyCatergoryDataFetch }) => {
    const { title, adult, available, roomFacilities, child, food_package, language, parking, basePrice: oldPrice, discValue, roomPrice, room_category_id, room_view_title, bed_type, size, smoking, status, images, room_size } = roomInfo;
    const [selectedImages, setSelectedImages] = useState([]);
    const [isUpdate, setIsUpdate] = useState(false);
    const [deleteingRoom, setDeleteingRoom] = useState(null);
    const [changeFacilities, setChangeFacilities] = useState(false);
    const [facilitiesData, setFacilitiesData] = useState(null);
    const [titleHiden, setTitleHiden] = useState(true);
    const [oldFacilities, setOldFacilities] = useState([...roomFacilities]);
    const [selectedFacilities, setSelectedFacilities] = useState([]);
    const [updateFacilities, setUpdateFacilities] = useState([]);
    const [roomStatus, setRoomStatus] = useState(roomInfo?.status);  //For Room status active.....
    const hotelId = localStorage.getItem("hotelId")
    const [loader, setLoader] = useState(false);  //For Room status active.....
    const [basePrice, setBasePrice] = useState(oldPrice ? oldPrice : "");
    const [discount, setDiscount] = useState(discValue ? discValue : "");
    const [netPrice, setNetPrice] = useState(roomPrice ? roomPrice : 0);
    const formData = new FormData();
    const handleBasePriceChange = (e) => {
        const price = parseFloat(e.target.value);
        setBasePrice(price);
        calculateNetPrice(price, discount);
    };

    const handleDiscountChange = (e) => {
        const discountValue = parseFloat(e.target.value);
        setDiscount(discountValue);
        calculateNetPrice(basePrice, discountValue);
    };

    const calculateNetPrice = (price, discountValue) => {
        const discountedPrice = price - (price * discountValue) / 100;
        setNetPrice(discountedPrice);
    };

    //<<<<<  This is confirm Modull Close function >>>>>
    const cencelModal = () => {
        setDeleteingRoom(null)
    };
    useEffect(() => {
        fetchFacilitiesData()
    }, [])
    // useEffect(() => {
    //     fetchRoomImagesData(roomId._id)
    // }, [roomId])
    // When newFacilities array changes, update updateFacilities conditionally
    // useEffect(() => {
    //     if (selectedFacilities.length > 0) {
    //         setUpdateFacilities(selectedFacilities);
    //     } else {
    //         setUpdateFacilities(oldFacilities);
    //     }
    // }, [selectedFacilities, oldFacilities]);
    // console.log("UpdateFacilities:", updateFacilities)

// console.log(selectedFacilities)
    //==============================================================
    //   <<<<<<<<  This code for Update room function >>>>>>>>>>>
    //==============================================================
    const handleRoomUpdated = async (event) => {
        setIsUpdate(true)
        event.preventDefault()
        const form = event.target;
        const view = form.view.value;
        const bed = form.bed.value;
        const title = form.title.value;
        const avaibleRooms = form.avaible_rooms.value;
        const size = form.size.value;
        const foods = form.foods.value;
        const smokPolicy = form.smok_policy.value;
        const language = form.language.value;
        const basePrice = form.base_price.value;
        // const offerPrice = form.offer_price.value;
        const aduls = form.aduls.value;
        const children = form.children.value;

        let roomData = {
            bed_type: bed,
            room_view_title: view,
            title,
            hide: titleHiden,
            // showTitle: titleHiden,
            hotel_id: hotelId,
            room_category_id: sendCategory._id,
            size,
            food_package: foods,
            smoking: smokPolicy,
            language: language,
            status: roomStatus,
            parking: 1,
            adult: aduls,
            child: children,
            discValue: discount,
            basePrice: basePrice,
            roomPrice: netPrice,
            available: avaibleRooms,
            roomFacilities: selectedFacilities
        }
        //====== call image update funtion ==========
        if (selectedImages.length > 0) {
            NewRoomImageUpload(selectedImages)
        }
        try {
            const response = await axios.patch(`${BASEURL}/partner/update-room/${roomId._id}`, roomData, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });
            toast.success(`${response.data.message}`)
            console.log(response.data);
            ModifyCatergoryDataFetch(sendCategory?._id)
            setIsUpdate(false)
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            setIsUpdate(false)
            throw new Error(error?.response?.data?.message);
        }
    }

    //==============================================================
    //   <<<<<<<<  This is Room Data Delete function >>>>>>>>>>>
    //==============================================================
    const handleDeleteRoom = async (roomInfo) => {
        try {
            const response = await axios.delete(`${BASEURL}/partner/delete-room/${roomInfo?._id}`, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });
            toast.success(`${response.data.message}`)
            console.log(response.data);
            setDeleteingRoom(null)
            ModifyCatergoryDataFetch(sendCategory._id)
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            throw new Error(error?.response?.data?.message);
        }
    }
    //===========================================================
    //        <<<< Room facilities data fatching here >>>>
    //============================================================
    const fetchFacilitiesData = async () => {
        try {
            const response = await axios.get(`${BASEURL}/partner/room-facilities`, {
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: localStorage.getItem('token'),
                },
            });
            setFacilitiesData(response.data);
        } catch (error) {
            console.log(error.response.data);
            throw new Error(error.response.data.message);
        }
    };

    //====================================================================
    //  <<<<  This code for room Image delete function here  >>>>
    //====================================================================
    const handleDeleteImage = async (imageData) => {
        const data = {
            room_id: roomId?._id,
            image_id: imageData?._id
        }
        // console.log(localStorage.getItem("token"))
        // console.log("hello", imageData)
        try {
            const response = await axios.delete(`${BASEURL}/partner/delete-room-image`, { data }, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });

            toast.success(`Remove image`)
            console.log(response.data);
            // refetch room data >>>>>>>>>>>>>>
            ModifyCatergoryDataFetch(sendCategory._id)
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            throw new Error(error?.response?.data?.message);
        }
    }

    //====================================================================
    //  <<<<  This code for room Image Update function here  >>>>
    //====================================================================
    const NewRoomImageUpload = async (selectedImages) => {
        if (selectedImages) {
            selectedImages.forEach((base64String) => {
                formData.append('images', base64String); // Append base64 string of images
            });

        }
        formData.append('data', JSON.stringify(roomId._id));
        try {
            const response = await axios.post(`${BASEURL}/partner/room-images`, formData, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });
            toast.success(`${response.data.message}`)
            console.log(response.data);
            setIsUpdate(false)
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            setIsUpdate(false)
            throw new Error(error?.response?.data?.message);
        }
    }

    //=====================================================
    //       This code for Reset facilities   
    //======================================================
    const handleResetFacilities = async () => {
        try {
            const response = await axios.delete(`${BASEURL}/partner/delete-room-facilities/${roomInfo?._id}`, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });
            // toast.success(`${response.data.message}`)
            console.log(response.data);
            ModifyCatergoryDataFetch(sendCategory?._id)
            // setIsUpdate(false)
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            // setIsUpdate(false)
            throw new Error(error?.response?.data?.message);
        }
    }

    //=====================================================
    //    This code for Room statuse active or deactive   
    //======================================================
    const handleActiveRoom = async (status, id) => {
        setRoomStatus(!roomStatus)
    }

    //<<<<<  This code for title show/hide >>>>>
    useEffect(() => {
        setTitleHiden(roomInfo?.hide)
    }, [])
    const handleTitleHidden = () => {
        if (titleHiden === true) {
            setTitleHiden(false)
        }
        else {
            setTitleHiden(true)
        }

    }
    // if(isLoading) {
    //     return <Loader></Loader>
    //   }
    console.log("hello:", selectedFacilities)
    return (
        <div>
            <div className="">
                <form onSubmit={handleRoomUpdated}>
                    <div className='flex justify-between items-center'>
                        <h2 className="font-bold text-blue-400 text-lg"><span className="text-black font-semibold">Room type: </span>{categoryData.name}</h2>
                        {/* <button onClick={handleDeleteRoom} type='button' className='btn btn-xs btn-error btn-outline'>Remove Room</button> */}

                    </div>
                    <div className=" w-full bg-white shadow rounded-xl my-4">
                        <h3 className="px-5 py-2 add_h_d_heater bg-[#EDF2F9]"><span className="text-xs text-gray-700 font-semibold">This is the name guests will see on the Fare.com website</span></h3>
                        <div className="px-5 pb-5">
                            <label className="label font-bold justify-start items-center gap-6">
                                <span className="label-text">Hotel Title</span>
                                <div className="form-control h-5">
                                    <label className="label cursor-pointer gap-2 h-5">
                                        <span onClick={handleTitleHidden} className="text-xs font-normal text-gray-500">Show title for your room</span>
                                        <input defaultChecked={roomInfo.hide == 1} type="checkbox" className="checkbox  checkbox-xs" />
                                    </label>
                                </div>
                            </label>
                            <input name="title" defaultValue={title} type="text" placeholder="Enter room title name" className="input input-sm   input-bordered  p-2 w-full h-full " />
                        </div>
                    </div>
                    <div className="input-container grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div className="bg-white pb-[90px] shadow-xl rounded-xl relative">
                            <h5 className="add_h_d_heater font-bold py-3 p-5 bg-[#EDF2F9] text-xl">Room Details</h5>
                            <div className="input_container p-5">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 ">
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Room view</span>
                                    </label>
                                    <input name="view"  defaultValue={room_view_title} required type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Bed type</span>
                                    </label>
                                    <input name="bed" defaultValue={bed_type} required type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Room size (Optional)</span>
                                        </label>
                                        <input name="size" defaultValue={size} type="number" placeholder="Square feet" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text"> Foods</span>
                                        </label>
                                        <select name="foods" defaultValue={food_package} className="select font-normal w-full select-sm input-bordered max-w-xs">
                                            <option>Breakfast Included</option>
                                            <option>Dinner Included</option>

                                        </select>
                                    </div>
                                    <div className="form-control  w-full">
                                        <label className="label">
                                            <span className="label-text">Smoking policy</span>
                                        </label>
                                        <select name="smok_policy" defaultValue={smoking} className="select font-normal w-full select-sm input-bordered max-w-xs">
                                            <option>Non-Smoking Room</option>
                                            <option>Allow-Smoking Room</option>

                                        </select>
                                    </div>
                                    <div className="form-control  w-full">
                                        <label className="label">
                                            <span className="label-text">Languages Spoken</span>

                                        </label>
                                        <select name="language" defaultValue={language} className="select font-normal w-full select-sm input-bordered max-w-xs">
                                            <option>Bangla</option>
                                            <option>English</option>
                                            <option>Urdu</option>
                                            <option>Any language</option>

                                        </select>
                                        <span className="label-text text-xs font-normal text-gray-500">(What languages do you or your staff speak?)</span>
                                    </div> <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Base Rate (per-night)</span>
                                        </label>
                                        <input
                                            name="base_price"
                                            required
                                            type="number"
                                            placeholder="0.00 BDT"
                                            className="input input-sm   input-bordered w-full"
                                            value={basePrice}
                                            onChange={handleBasePriceChange}
                                        />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Discount (%)</span>
                                        </label>
                                        <input
                                            name="discount"
                                            required
                                            type="number"
                                            placeholder="0 %"
                                            className="input input-sm   input-bordered w-full"
                                            value={discount}
                                            onChange={handleDiscountChange}
                                        />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text font-semibold">Net Price</span>
                                        </label>
                                        <input name="net_price" readOnly required type="text" value={netPrice ? `${netPrice}` : "0.00"} className="input bg-green-100 font-bold input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Available Room</span>
                                        </label>
                                        <input name="avaible_rooms" defaultValue={available} type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 py-5 shadow-md rounded-md p-2 mt-2 ">
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Aduls</span>
                                        </label>
                                        <input name="aduls" defaultValue={adult} type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Children</span>
                                        </label>
                                        <input name="children" defaultValue={child} type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                </div>
                                {/*==================== This code for show previous Image ==================*/}
                                <div className="ll">
                                    <h2 className="font-semibold my-4">Previous images</h2>
                                    {
                                        images.length > 0 ?
                                            <PhotoProvider>
                                                <div className="grid grid-cols-5 gap-3 mt-3">
                                                    {
                                                        images?.map((images, i) => {
                                                            return (
                                                                <div key={i} className="image rounded relative">
                                                                    <span onClick={() => handleDeleteImage(images)} className='absolute top-[-8px] right-[-8px] text-xl cursor-pointer font-semibold text-red-500'><IoIosCloseCircleOutline /></span>
                                                                    <PhotoView src={images.imageUrl}>
                                                                        <img className='w-full rounded-md cursor-pointer' src={images.imageUrl} alt="image" />
                                                                    </PhotoView>
                                                                </div>
                                                            )
                                                        }
                                                        )
                                                    }

                                                </div>
                                            </PhotoProvider>
                                            :
                                            <p className='text-gray-400 '>No images available in this room</p>
                                    }
                                </div>
                                <ImageChangeBox
                                    selectedImages={selectedImages}
                                    setSelectedImages={setSelectedImages}
                                ></ImageChangeBox>
                            </div>
                            {/* <div className="absolute bottom-2  w-full flex justify-center items-center left-0">
                                <input className="w-11/12  create_room_btn font-bold " type="submit" disabled={isUpdate} value={isUpdate ? "Please wait" : "Update Now"}></input>
                            </div> */}
                        </div>
                        {/*==================== This code for select room Facilites ==================*/}
                        {
                            // changeFacilities ?
                            //     <NewFacilitiesSelected
                            //         setChangeFacilities={setChangeFacilities}
                            //         selectedFacilities={selectedFacilities}
                            //         setSelectedFacilities={setSelectedFacilities}
                            //         facilitiesData={facilitiesData}
                            //     ></NewFacilitiesSelected>
                            //     :
                            //     <ManageFacilites
                            //         setChangeFacilities={setChangeFacilities}
                            //         room_facility={room_facility}
                            //         facilitiesData={facilitiesData}
                            //     ></ManageFacilites>
                            <ManageFacilites
                                setChangeFacilities={setChangeFacilities}
                                room_facility={roomFacilities}
                                facilitiesData={facilitiesData}
                                selectedFacilities={selectedFacilities}
                                setSelectedFacilities={setSelectedFacilities}
                                handleResetFacilities={handleResetFacilities}
                            ></ManageFacilites>
                        }
                    </div>
                    <div className="p-5 w-full shadow-md rounded-md mt-5 gap-6  flex justify-end items-center">

                        <div className="flex justify-end items-center gap-5">
                            <label onClick={() => setDeleteingRoom(roomInfo)} htmlFor="confirmation-modal" className='text-3xl text-blue-400 hover:text-red-500 cursor-pointer'><MdDeleteSweep /></label>
                            <div className="flex items-center gap-2 justify-around">
                                {
                                    roomInfo?.status == 1 ? <span className='text-xs font-semibold text-green-500'>Active</span> : <span className='text-xs font-semibold text-red-500'>Inactive</span>
                                }
                                {
                                    loader
                                        ?
                                        <span className='w-7 h-7'> <Puff
                                            height="25"
                                            width="25"
                                            radius={1}
                                            color="#4fa94d"
                                            ariaLabel="puff-loading"
                                            wrapperStyle={{}}
                                            wrapperClass=""
                                            visible={true}
                                        /></span>

                                        :

                                        <input onClick={() => handleActiveRoom(roomInfo?.status, roomInfo?.id)} type="checkbox" className="toggle toggle-sm toggle-info" defaultChecked={roomInfo?.status == 1 ? true : false} />
                                }

                            </div>


                        </div>
                        <input className="px-7 p-1 text-sm room_create_btn font-bold " type="submit" disabled={isUpdate} value={isUpdate ? "Please wait" : "Update Now"}></input>
                    </div>
                </form>
            </div>
            {/*==================== This code for Delete room confirmation ==================*/}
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