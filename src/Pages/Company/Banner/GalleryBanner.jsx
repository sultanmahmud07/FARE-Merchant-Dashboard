import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { FiEdit } from 'react-icons/fi';
import { FiCamera } from 'react-icons/fi';
import { MdDelete } from 'react-icons/md';
import { MdLocationOn } from 'react-icons/md';
import SimpleImageSlider from "react-simple-image-slider";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, { useRef, useState } from "react";
import axios from 'axios';
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Pagination, Navigation } from "swiper";
import BannerImageSelectBox from './BannerImageSelected/BannerImageSelected';
import BASEURL from '../../../../Constants';
import Swal from 'sweetalert2';
import Loader from '../../Shared/Loader/Loader';
import { useQuery } from '@tanstack/react-query';

const GalleryBanner = () => {
    const [selectedImages, setSelectedImages] = useState([]);
    const [imageURLs, setImageURLs] = useState([]);
    const [loading, setLoading] = useState(false);
    const hotelId = localStorage.getItem("hotelId")

// const bannerData = []
    //   =========================================================
    //    <<<< Banner Image Data Recived function here  >>>>>
    //   =========================================================
    const { data: bannerData = [], refetch, isLoading } = useQuery({
        queryKey: ['bannerData'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/hotel-images/${hotelId}`,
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
    //   =========================================================
    //      <<<<<<<<< Banner Image Upload function here >>>>>>>
    //   =========================================================
    const handleBannerImageUpload = async () => {
        try {
            setLoading(true)
            const fileDataPromises = selectedImages.map((file) => {
                return new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.readAsDataURL(file);
                    reader.onloadend = () => resolve(reader.result);
                    reader.onerror = (error) => reject(error);
                });
            });

            const base64DataArray = await Promise.all(fileDataPromises);
            const arrayOfObjects = selectedImages.map((base64String, index) => {
                return { order: index + 1, imageUrl: base64String };
              });
              
            //   console.log(arrayOfObjects);
            const hotelId = localStorage.getItem("hotelId")
            // const bannerData = {
            //     hotel_id: hotelId,
            //     images: arrayOfObjects
            // }
            const formData = new FormData();
            if (selectedImages) {
            //   formData.append('images', arrayOfObjects);
            selectedImages.forEach((base64String) => {
                formData.append('images', base64String); // Append base64 string of images
            });
             
            }
          formData.append('data', JSON.stringify(hotelId));
        //   console.log(formData)
            // console.log(bannerData)
            const response = await axios.post(`${BASEURL}/partner/hotel-images`, formData,
                {
                    headers: {
                        Authorization:  localStorage.getItem("token")
                    }
                }
            )
            setLoading(true)
            console.log(response.data)
            if (response?.data?.message) {
                Swal.fire(
                    'Good job!',
                    `${response.data.message}`,
                    'success'
                )
            }
            setSelectedImages([]);
            refetch()
            setLoading(false)
            return response.data;
        }
        catch (error) {
            toast.error('Your Room Create failed!!', {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            setLoading(false)
            console.log(error.response.data)
            throw new Error(error.response.data.message);
        }
    }


    //   =========================================================
    //      <<<<<<<<< Banner Image Delete function here >>>>>>>
    //   =========================================================
    const handleBannerImageDelete = async (images) => {
        // console.log(images)
        const data = {
            hotel_id: hotelId,
            image_id : images?._id

        }
       
        try {
            const response = await axios.delete(`${BASEURL}/partner/hotel-images`, {data},{
                headers: {
                    Authorization:  localStorage.getItem("token")
                }
            });
            refetch()
            toast.success(`${response.data.message}`)
            console.log(response.data);
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            throw new Error(error?.response?.data?.message);
        }
    }



    if (isLoading) {
        return <Loader></Loader>
    }
    console.log(bannerData?.data)
    return (
        <div className="main">
            {/* <div className="">
                <div className="flex items-center justify-between mb-3">
                    <div className='mt-3'>
                        <div className="flex items-center gap-3 ">
                            <div className='w-20   '><img src="https://us.123rf.com/450wm/ankreative/ankreative1703/ankreative170300076/74441069-k-logo-de-lettre-de-luxe-avec-texture-or-arrondi-et-%C3%A9tincelles.jpg?ver=6" alt="" /></div>
                            <h2 className='text-black font-bold capitalize text-4xl'>Hotel Regal Palace</h2>
                        </div>

                    </div>
                </div>
                <PhotoProvider
                    speed={() => 800}
                    easing={(type) => (type === 2 ? 'cubic-bezier(0.36, 0, 0.66, -0.56)' : 'cubic-bezier(0.34, 1.56, 0.64, 1)')}
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pb-8">

                        <div className="w-full">
                            <SimpleImageSlider
                                width="35%"
                                height="49%"
                                images={imageURLs}
                                showBullets={true}
                                showNavs={true}
                                autoPlay={false}
                                autoPlayDelay={2.0}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-3 gap-y-1">
                            {
                                selectedImages.map((image, index) => {
                                    return (
                                        <div key={index} className="relative">
                                            <PhotoView src={imageURLs[index]}>
                                                <img className='rounded-xl cursor-pointer max-h-[158px]' src={imageURLs[index]} alt="" />
                                            </PhotoView>
                                            <span className='w-8 h-8 absolute text-xl mt-1  top-1 right-4 text-white font-bold'> <label htmlFor="my-modal-3" className='btn btn-outline btn-primary btn-sm cursor-pointer' ><FiEdit></FiEdit></label></span>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                </PhotoProvider>

            </div> */}
            <div className="slider">
                <Swiper
                    pagination={{
                        type: "progressbar",
                    }}
                    navigation={true}
                    modules={[Pagination, Navigation]}
                    className="mySwiper"
                >
                    {bannerData?.data?.images?.length > 0
                        ?
                        <>
                            {
                                bannerData?.data?.images.map((image, index) => {
                                    // console.log(image)
                                    return (
                                        <SwiperSlide key={index}>
                                            <div className="relative">
                                                <span onClick={() => handleBannerImageDelete(image)} className="delete absolute top-3 right-4 text-white font-bold text-3xl cursor-pointer">
                                                    <MdDelete></MdDelete>
                                                </span>
                                                <img className='w-full h-80' src={image?.imageUrl} alt="" />
                                            </div>
                                        </SwiperSlide>
                                    )
                                })
                            }
                        </>
                        :
                        <>
                            {
                                selectedImages.map((image, index) => {
                                    return (
                                        <SwiperSlide key={index}>
                                            <div className="ll">
                                                <img className='w-full h-72' src={imageURLs[index]} alt="" />
                                            </div>
                                        </SwiperSlide>
                                    )
                                })
                            }
                        </>
                    }
                </Swiper>
            </div>
            <BannerImageSelectBox
                handleBannerImageUpload={handleBannerImageUpload}
                selectedImages={selectedImages}
                setSelectedImages={setSelectedImages}
                imageURLs={imageURLs}
                setImageURLs={setImageURLs}
                loading={loading}
            ></BannerImageSelectBox>
        </div>
    )
}

export default GalleryBanner;