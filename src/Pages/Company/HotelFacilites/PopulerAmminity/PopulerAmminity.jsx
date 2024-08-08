import React, { useState } from 'react'
import axios from 'axios';
import { toast } from 'react-hot-toast';
import Swal from 'sweetalert2';
import { useQuery } from '@tanstack/react-query';
import BASEURL from '../../../../../Constants';

const PopulerAmminity = () => {
    const [selectedPopularFacilities, setSelectedPopularFacilities] = useState([]);
    const hotelId = localStorage.getItem("hotelId")
    const allAmenities = [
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
            name: "GYM",

        },
        {
            id: 12,
            name: "24/7 front desk",

        },
        {
            id: 13,
            name: "Room service",
        },
        {
            id: 14,
            name: "Business services",
        },
        {
            id: 15,
            name: "Free airport shuttle",
        },
    ]
    //===========================================================
    //       <<<< Single Hotel facilities data fatching here >>>>
    //============================================================
    const { data: isHotelPopularFacilites = [], refetch } = useQuery({
        queryKey: ['is-hotel-popular-facilites'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/amenities/${hotelId}`,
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
    const handlePopularFacilityAdd = (item) => {
        const { id, name } = item;
        // Check if the selected item already exists in selectedFacilities
        const isItemAlreadySelected = selectedPopularFacilities.some(
            (facility) =>
                facility.id === id
        );
        if (!isItemAlreadySelected) {
            const newSelectedFacilities = [
                ...selectedPopularFacilities,
                { name: name, id: id },
            ];
            setSelectedPopularFacilities(newSelectedFacilities);
        }

    };


    const handlePopularFacilitiesSave = async () => {
        // console.log(selectedPopularFacilities)
        try {
            const response = await axios.post(`${BASEURL}/partner/add-amenities/${hotelId}`, selectedPopularFacilities,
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
            setSelectedPopularFacilities([])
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
    // console.log(selectedPopularFacilities)
    const alreadyFacilityItemIds = isHotelPopularFacilites?.data?.map(item => item.name);
    return (
        <div className="aminities mb-2 p-5">
            <h4 className="text-[#1A1B1A] font-semibold py-2">Popular Amenities</h4>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 p-2 bg-[#D5F1F1]">
                {
                    allAmenities?.map((item, i) => {
                        const isFacilityInRoom = alreadyFacilityItemIds?.includes(item?.name);
                        return (
                            <div key={i} className="flex  text-sm flex-col items-center justify-start gap-2 bg-white p-3 ">
                                <label onClick={() => handlePopularFacilityAdd(item)} className="cursor-pointer label gap-4">
                                    <span className="text-sm text-center text-black">{item.name}</span>
                                    <input type="checkbox" defaultChecked={isFacilityInRoom} className="checkbox checkbox-success checkbox-xs" />
                                </label>
                            </div>
                        )
                    })
                }
            </div>
            <div className="button-tag flex items-center justify-center mt-5">
                <button onClick={handlePopularFacilitiesSave} className='btn bg-blue-500 hover:bg-blue-700 text-white btn-sm border-none'>Save Now</button>
            </div>
        </div>
    )
}

export default PopulerAmminity