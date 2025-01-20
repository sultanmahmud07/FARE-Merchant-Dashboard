import React, { useContext } from 'react'
import { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from 'react-icons/io';
import { BsCalendarDay } from 'react-icons/bs';
import { MdBedroomChild } from 'react-icons/md';
import { MdOutlineLocalOffer } from 'react-icons/md';
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import axios from 'axios';
import AvailableRoomSetModul from './AvailableRoomSetModul/AvailableRoomSetModul';
import BASEURL from '../../../../Constants';
import { AuthContext } from '../../../context/AuthProvider';

const DailyRoomSchedule = () => {
    const [roomData, setRoomData] = useState(null);
    const [availableRoom, setAvailableRoom] = useState(null);
    const { selectedRoom, setSelectedRoom } = useContext(AuthContext)
    const { selectedDates, setSelectedDates } = useContext(AuthContext)
    const { inputDay, setinputDay } = useContext(AuthContext)
    const { basePrice, setBasePrice } = useContext(AuthContext)
    const { discount, setDiscount } = useContext(AuthContext)
    const { netPrice, setNetPrice } = useContext(AuthContext)
    const hotelId = localStorage.getItem("hotelId")
    //  <<<<<  This is Modull Close function >>>>>>>>>>>>>>>>>>
    const cencelModal = () => {
        setRoomData(null)
        setSelectedDates([])
        setinputDay("")
        setDiscount("")
        setBasePrice("")
        setNetPrice(0)
        setSelectedRoom(null)
    };
    // console.log(selectedRoom)
    // <<<<<<<<< Category Data Recived >>>>>>>>>>
    const { data: categoryRoomData = [], refetch, isLoading } = useQuery({
        queryKey: ['category-room-data'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/category-rooms/${hotelId}`,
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

    // console.log(singleRoomData)
    const fetchRoomData = async () => {
        try {
            const response = await axios.get(`${BASEURL}/partner/availability/${roomData?.id}`,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            // console.log(response?.data?.data)
            setAvailableRoom(response?.data?.data)
            return response.data;
        }
        catch (error) {
            console.log(error.response.data)
            throw new Error(error.response.data);
        }
    }
    useEffect(() => {
        fetchRoomData()
    }, [roomData])
    // console.log(roomData)
    const handleEditAvailableRoom = async () => {
        // const dates = ['Tue Mar 12 2024', 'Wed Mar 13 2024', 'Thu Mar 14 2024'];
        const formattedDates = selectedDates.map(dateString => {
            const date = new Date(dateString);
            const formattedDate = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
            return formattedDate;
        });
        const data = {
            room_id: roomData?.id,
            availableDate: formattedDates,
            price: netPrice,
            basePrices: basePrice,
            discValues: discount,
            available: inputDay
        }
        // console.log(data)
        try {
            const response = await axios.patch(`${BASEURL}/partner/availability`, data,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            toast.success(`${response.data.message}`)
            // refetch()
            // roomRefetch()
            setSelectedDates([])
            setinputDay("")
            setDiscount("")
            setBasePrice("")
            setNetPrice(0)
            setSelectedRoom(null)
            fetchRoomData()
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
    // console.log(categoryRoomData?.data)
    // console.log(availableRoom)
    return (
        <div className="bg-white  rounded-md shadow-md ">
            <h3 className="px-5 py-3 add_h_d_heater uppercase bg-[#EDF2F9]"><span className="text-xl text-gray-700 font-bold flex items-center justify-between">Rooms Schedule <MdBedroomChild /></span></h3>
            <div className="grid grid-cols-1 p-5   w-full">
                {
                    categoryRoomData?.data ?
                        <div>
                            <div className="flex flex-col gap-2">
                                {
                                    categoryRoomData?.data?.map((category, i) => {
                                        return (
                                            <div key={i} className="car">
                                                <span className='w-40 cursor-pointer text-lg capitalize hover:text-blue-500 transition font-semibold '>{i + 1}. {category.categoryName} ({category?.rooms.length})</span>
                                                <div className="room_container">
                                                    {
                                                        category?.rooms.map((room, i) => {
                                                            return (
                                                                <div key={i} className="flex flex-col  ml-10">
                                                                    <div className="flex gap-1">
                                                                        <span className='cursor-pointer capitalize mb-2 px-4 w-full bg-[#368f8b85] hover:bg-blue-300 rounded text-white  transition  font-semibold '>{room.title} </span>
                                                                        <label
                                                                            onClick={() => setRoomData(room)}
                                                                            htmlFor="confirmation-modal"
                                                                            className='cursor-pointer mb-2 flex items-center justify-center gap-1 text-white px-2  bg-blue-400 rounded hover:bg-blue-500  transition  font-semibold '
                                                                        >
                                                                            <BsCalendarDay /> R
                                                                        </label>
                                                                        <span className='cursor-pointer mb-2 flex items-center justify-center gap-1 text-white  px-2 rounded  bg-green-500 hover:bg-green-600  transition  font-semibold '><MdOutlineLocalOffer />D</span>
                                                                    </div>
                                                                </div>
                                                            )
                                                        })
                                                    }
                                                </div>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                            {
                                roomData &&
                                <AvailableRoomSetModul
                                    closeModal={cencelModal}
                                    successAction={handleEditAvailableRoom}
                                    successButton={`Save change`}
                                    modalData={roomData}
                                    availableRoom={availableRoom}
                                ></AvailableRoomSetModul>
                            }

                        </div>
                        :
                        <p className='font-bold text-2xl uppercase text-gray-300 text-center mt-16'>No rooms available!</p>
                }
            </div>
        </div>

    )
}

export default DailyRoomSchedule