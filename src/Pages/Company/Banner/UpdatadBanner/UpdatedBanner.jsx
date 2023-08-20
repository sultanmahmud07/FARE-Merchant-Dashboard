import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { FiEdit } from 'react-icons/fi';
import { FiCamera } from 'react-icons/fi';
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
import Swal from 'sweetalert2';
import { useQuery } from '@tanstack/react-query';
import BASEURL from '../../../../../Constants';
import Loader from '../../../Shared/Loader/Loader';
import BannerImageSelectBox from '../BannerImageSelected/BannerImageSelected';

const UpdatedBanner = () => {
    const [selectedImages, setSelectedImages] = useState([]);
    const [imageURLs, setImageURLs] = useState([]);
    const [loading, setLoading] = useState(false);

    // Banner Image Upload function here >>>>>>>>>>>>>>>>>>>>>>>>>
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
            const hotelId = localStorage.getItem("hotelId")
            const bannerData = {
                hotel_id: hotelId,
                order: 1,
                images: base64DataArray
            }
            // console.log(bannerData)
            const response = await axios.post(`${BASEURL}/partner/partner-hotel-image`, bannerData,
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            )
            setLoading(true)
            console.log(response.data)
            if (response?.data?.msg) {
                Swal.fire(
                    'Good job!',
                    `${response.data.msg}`,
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

    // <<<<<<<<< Banner Image Data Recived function here  >>>>>>>>>>
    const { data: bannerData = [], refetch, isLoading } = useQuery({
        queryKey: ['bannerData'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/partner-hotel-image`,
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


    if (isLoading) {
        return <Loader></Loader>
    }
    console.log(bannerData.data)
    return (
        <div className="main">
            <div className="slider">
                <Swiper
                    pagination={{
                        type: "progressbar",
                    }}
                    navigation={true}
                    modules={[Pagination, Navigation]}
                    className="mySwiper"
                >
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
                </Swiper>
            </div>
            <BannerImageSelectBox
                handleBannerImageUpload={handleBannerImageUpload}
                selectedImages={selectedImages}
                setSelectedImages={setSelectedImages}
                imageURLs={imageURLs}
                setImageURLs={setImageURLs}
                loading={loading}
                alreadyPostedImage={imageURLs[index]}
            ></BannerImageSelectBox>
        </div>
    )
}

export default UpdatedBanner;