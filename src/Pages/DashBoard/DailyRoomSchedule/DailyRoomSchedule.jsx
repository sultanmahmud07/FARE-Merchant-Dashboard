import React from 'react'
import { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from 'react-icons/io';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { AiOutlineCloseCircle } from 'react-icons/ai';
import { GiHouseKeys } from 'react-icons/gi';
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
    const { data: categoryData = [], refetch, isLoading } = useQuery({
        queryKey: ['categoryData'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/partner-room-category`,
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
    const data = [
        {
            id: 1,
            categoryName: "Queen Bed",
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
        <div>
            <div className="flex flex-col gap-4">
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
                                                    <div className="flex gap-2">
                                                        <span className='cursor-pointer capitalize mb-2 px-4 w-40 bg-blue-200 hover:bg-blue-300  transition  font-semibold '>{i + 1}. {room.title}</span>
                                                        <label
                                                            onClick={() => setRoomData(room)}
                                                            htmlFor="confirmation-modal"
                                                            className='cursor-pointer mb-2 px-4  bg-blue-200 hover:bg-blue-300  transition  font-semibold '
                                                        >
                                                           available
                                                        </label>
                                                        <span className='cursor-pointer mb-2 px-4  bg-blue-200 hover:bg-blue-300  transition  font-semibold '>set discount</span>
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
    )
}

export default DailyRoomSchedule