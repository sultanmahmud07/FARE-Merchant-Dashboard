import React from 'react'
import { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from 'react-icons/io';
import { BsCalendarDay } from 'react-icons/bs';
import { MdBedroomChild } from 'react-icons/md';
import { MdOutlineLocalOffer } from 'react-icons/md';
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import axios from 'axios';
import BASEURL from '../../../../Constants';
import AvailableRoomSetModul from './AvailableRoomSetModul/AvailableRoomSetModul';

const DailyRoomSchedule = () => {
    const [roomData, setRoomData] = useState(null);
    //  <<<<<  This is Modull Close function >>>>>>>>>>>>>>>>>>
    const cencelModal = () => {
        setRoomData(null)
    };
    // <<<<<<<<< Category Data Recived >>>>>>>>>>
    // const { data: categoryData = [], refetch, isLoading } = useQuery({
    //     queryKey: ['categoryData'],
    //     queryFn: async () => {
    //         const response = await axios.get(`${BASEURL}/partner/partner-room-category`,
    //             {
    //                 headers: {
    //                     Accept: 'application/json',
    //                     'Content-Type': 'application/json',
    //                     Authorization:  localStorage.getItem("token")
    //                 }
    //             }
    //         )
    //         return response.data;
    //     }
    // })
    const data = [
        {
            id: 1,
            categoryName: "Queen Bed",
            rooms: [
                {
                    id: 1,
                    title: "Deluxe Queen Room"
                },
                {
                    id: 1,
                    title: "Single room"
                },
                {
                    id: 1,
                    title: "Single room"
                }
            ]
        },
        {
            id: 1,
            categoryName: "Premium Deluxe",
            rooms: [
                {
                    id: 1,
                    title: "Single room"
                },
                {
                    id: 1,
                    title: "Single room"
                },
                {
                    id: 1,
                    title: "Single room"
                }
            ]
        },
        {
            id: 1,
            categoryName: "Premium Twin",
            rooms: [
                {
                    id: 1,
                    title: "Single room"
                },
                {
                    id: 1,
                    title: "Single room"
                },
                {
                    id: 1,
                    title: "Single room"
                }
            ]
        },
    ]

    const handleEditAvailableRoom = () => {
        console.log("first")
    }
    // console.log(categoryData)
    return (
        <div className="bg-white  rounded-md shadow-md ">
            <h3 className="px-5 py-3 add_h_d_heater uppercase bg-[#EDF2F9]"><span className="text-xl text-gray-700 font-bold flex items-center justify-between">Rooms Schedule <MdBedroomChild/></span></h3>
            <div className="grid grid-cols-1 p-5   w-full">
                <div>
                    <div className="flex flex-col gap-2">
                        {
                            data.map((category, i) => {
                                return (
                                    <div className="car">
                                        <span className='w-40 cursor-pointer text-lg capitalize hover:text-blue-500 transition font-semibold '>{i + 1}. {category.categoryName} (3)</span>
                                        <div className="room_container">
                                            {
                                                category.rooms.map((room, i) => {
                                                    return (
                                                        <div className="flex flex-col  ml-10">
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
                        ></AvailableRoomSetModul>
                    }

                </div>
            </div>
        </div>

    )
}

export default DailyRoomSchedule