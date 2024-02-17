import React, { useEffect, useState } from 'react'
import { LuImagePlus } from 'react-icons/lu';
import { AiOutlineClose } from 'react-icons/ai';
import ConfirmationModal from '../../Shared/ConfirmationModal/ConfirmationModal';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import BASEURL from '../../../../Constants';

const SliderCard = ({ refetch, sliderInfo }) => {
    const { title, link, image, description } = sliderInfo;
    const [editImgActive, setEditImgActive] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);
    const [deleteingSlider, setDeleteingSlider] = useState(null);
    const [newTitle, setNewTitle] = useState(title);
    const [newDescription, setNewDescription] = useState(description);
    const [newLink, setNewLink] = useState(link);

console.log(sliderInfo)
    const handleEdinImgActive = () => {
        setEditImgActive(true)
    }
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setSelectedImage(file);

        const reader = new FileReader();
        reader.onload = () => {
            setPreviewImage(reader.result);
        };
        reader.readAsDataURL(file);
    };
    const handleCloseNewImage = () => {
        setPreviewImage(null)
    }
    const cencelModal = () => {
        setDeleteingSlider(null)
    };

    //============================================================
    // <<<<<<<<< Promotion slider Updated function here >>>>>>>>>>
    // ===========================================================
    const handleUpdateSlider = async (sliderInfo) => {
        const hotelId = localStorage.getItem("hotelId")
        // Create the data object
        let data = {
            hotel_id: hotelId,
            title: newTitle,
            description: newDescription,
            link: newLink,
        };

        // Check if previewImage is not null and add the image property
        // if (previewImage) {
        //     data = {
        //         ...data, // Spread the existing properties
        //         image: previewImage, // Add the new property
        //     };
        // }
        // console.log(data)
        const formData = new FormData();
        if (selectedImage) {
            formData.append('images', selectedImage);

        }
        formData.append('data', JSON.stringify(data));
        //   console.log(formData)
        try {
            const response = await axios.patch(`${BASEURL}/partner/promotion/${sliderInfo?._id}`, formData, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });
            toast.success(`${response.data.message}`)
            console.log(response.data);
            setPreviewImage(null)
            refetch()
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            throw new Error(error?.response?.data?.message);
        }
    }


    //============================================================
    // <<<<<<<<< Promotion slider Delete function here >>>>>>>>>>
    // ===========================================================
    const handleDeleteSlider = async (sliderInfo) => {
        try {
            const response = await axios.delete(`${BASEURL}/partner/promotion/${sliderInfo?._id}`, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });

            toast.success(`${response.data.message}`)
            console.log(response.data);
            setDeleteingSlider(null)
            refetch()
            return response.data;
        } catch (error) {
            console.log(error);
        }
        // console.log(sliderInfo)

    }

    useEffect(() => {
        setNewTitle(sliderInfo?.title)
        setNewDescription(sliderInfo?.description)
        setNewLink(sliderInfo?.link)
    }, [sliderInfo])

    return (
        <form className="form w-full flex  bg-white shadow-md rounded-md p-5">
            <div className="md:w-1/4 w-full mt-3">
                <div className="flex items-center justify-center">
                    {/* <label htmlFor="image" className="mr-2">Select an image:</label> */}
                    <input
                        type="file"
                        id="image"
                        name="image"
                        accept="image/*"
                        className="hidden input-fild bg-white  "
                        onChange={handleImageChange}
                    />
                    <div className="flex items-center justify-start flex-col gap-1 w-full h-full rounded-md">
                        {
                            editImgActive ?
                                <div className="flex flex-col justify-center">
                                    {previewImage ? (
                                        <img
                                            src={previewImage}
                                            alt="Selected Image"
                                            className="w-full h-full shadow mr-2 "
                                        />
                                    ) : (
                                        <span className="mr-2 text-center text-xs font-semibold text-green-600"></span>
                                    )}
                                    {
                                        previewImage ?
                                            <span className='text-xs text-center bg-green-300 py-1 px-2 rounded-xl cursor-pointer' onClick={() => document.getElementById('image').click()}>Change image</span>
                                            :
                                            <button
                                                type="button"
                                                className=" rounded-md text-4xl md:mt-2 px-12 py-12 flex items-center justify-center text-gray-500 bg-[#F9FAFD] border-dashed p-3"
                                                onClick={() => document.getElementById('image').click()}
                                            >
                                                <LuImagePlus />
                                            </button>
                                    }
                                </div>
                                :
                                <div className="img p-2 relative w-full mt-1">
                                    <span onClick={() => handleCloseNewImage()} className={`${previewImage ? "block" : "hidden"} absolute cursor-pointer right-0 top-4 w-5 h-5 rounded-full flex items-center justify-center bg-red-500 text-white`}><AiOutlineClose></AiOutlineClose></span>
                                    <button
                                        type="button"
                                        className="w-full "
                                        onClick={() => document.getElementById('image').click()}
                                    >
                                        {previewImage ?
                                            <img
                                                src={previewImage}
                                                alt="Selected Image"
                                                className="w-full h-full shadow m-2 "
                                            />
                                            :
                                            <img className='full' src={image} alt="" />
                                        }
                                    </button>
                                    {/* <img className='full' src={image} alt="" />
                                    <div className="flex justify-center">
                                        <button onClick={handleEdinImgActive} type='button' className='btn btn-outline btn-primary btn-xs'>Change img</button>
                                    </div> */}
                                </div>
                        }


                    </div>
                </div>
            </div>
            <div className="w-full md:w-3/4 p-2 relative">
                <div className="w-full flex gap-4 items-center">
                    <div className="w-full md:w-3/4">
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Title</span>
                            </label>
                            <input name="title" type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Enter your slider title" className="input input-sm   input-bordered w-full" />
                        </div>
                        <div className="grid grid-cols-2 gap-2 w-full">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">discripttion</span>
                                </label>
                                <textarea name='disc' value={newDescription} onChange={(e) => setNewDescription(e.target.value)} className="textarea textarea-bordered w-full textarea-xs" placeholder="Description"></textarea>
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Link (optional)</span>
                                </label>
                                <textarea name='link' value={newLink} onChange={(e) => setNewLink(e.target.value)} className="textarea textarea-bordered w-full textarea-xs" placeholder="Provite Your Link"></textarea>
                            </div>
                        </div>
                    </div>
                    <div className="w-1/4 md:px-8 flex flex-col gap-2 mt-2 items-center justify-center">
                        {/* <button onClick={() => handleDeleteSlider(id)} type='button' className='btn btn-outline btn-error w-full btn-sm'>Remove</button> */}
                        <label onClick={() => setDeleteingSlider(sliderInfo)} htmlFor="confirmation-modal" className='btn btn-outline btn-error w-full btn-sm'>Remove</label>
                        <button type="button" onClick={() => handleUpdateSlider(sliderInfo)} className='company_inf_add_btn bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2]  w-full py-2 uppercase'>Update</button>
                    </div>
                </div>
            </div>

            {
                deleteingSlider && <ConfirmationModal
                    title={`Are you sure you want to delete?`}
                    message={`If you delete ${deleteingSlider?.title}. It cannot be undon`}
                    closeModal={cencelModal}
                    successAction={handleDeleteSlider}
                    successButton={`Delete`}
                    modalData={deleteingSlider}
                ></ConfirmationModal>
            }
        </form>
    )
}

export default SliderCard