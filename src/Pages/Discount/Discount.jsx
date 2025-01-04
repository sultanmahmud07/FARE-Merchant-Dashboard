import React, { useState } from 'react'
import DiscountCard from './DiscountCard/DiscountCard'
import CreateDiscount from './CreateDiscount/CreateDiscount'
import axios from 'axios';
import { toast } from 'react-hot-toast';
import Swal from 'sweetalert2';
import { useQuery } from '@tanstack/react-query';
import BASEURL from '../../../Constants';
const Discount = () => {
    const [searchTerm, setSearchTerm] = useState("")
    const [noData, setNoData] = useState("")
    //===========================================================
    //       <<<< Discount data fetching here >>>>
    //============================================================
    const { data: extraServices = [], refetch } = useQuery({
        queryKey: ['extra-services'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/service/${hotelId}`,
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
    const userData = [
        {
            user_name: "Sultan Mahmud",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 15,
            mathod: "Bkash",
            status: "Active",
            details: "Details",
            title: "Single room with ac"

        },
        {
            user_name: "Asad Khan",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 25,
            mathod: "Bkash",
            status: "Expried",
            details: "Details",
            title: "Single room with ac"

        },
        {
            user_name: "Rasel Hossine",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 12,
            mathod: "Bkash",
            status: "Expried",
            details: "Details",
            title: "Single room with ac"

        },
        {
            user_name: "Rafiqul Islam",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 24,
            mathod: "",
            status: "Active",
            details: "Payment",
            title: "Single room with ac"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 50,
            mathod: "Bkash",
            status: "Recevie",
            details: "Expried",
            title: "Single room with ac"

        },
        {
            user_name: "Kader Ali",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 25,
            mathod: "Bkash",
            status: "Recevie",
            details: "Payment",
            title: "Single room with ac"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 25,
            mathod: "Bkash",
            status: "Recevie",
            details: "Payment",
            title: "Single room with ac"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 25,
            mathod: "Bkash",
            status: "Recevie",
            details: "Payment",
            title: "Single room with ac"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 25,
            mathod: "Bkash",
            status: "Active",
            details: "Details",
            title: "Single room with ac"

        },
    ]
    return (
        <div className=''>
            <div className="bg-white px-5 p-2 flex gap-5 lg:gap-48 items-center">
                <h2 className="text-gray-600 text-xl font-bold ">Manage Coupon</h2>
                <input onChange={event => {
                    setSearchTerm(event.target.value)
                }} type="text" placeholder="search" className="input p-3 shadow input-xs  pr-16" />
            </div>
            <CreateDiscount></CreateDiscount>
            <div className="grid grid-cols-2 lg:grid-cols-5 w-full bg-[#EDF2F9] px-5 shadow-md py-2 mt-2">
                <div className="flex gap-4 items-center">
                    <h2 className='text-gray-600 text-sm font-bold'>No:</h2>
                    <h2 className='text-gray-600 text-sm font-bold'>Name</h2>
                </div>

                <div className="">
                    <h2 className='text-gray-600  text-sm font-bold'>Items</h2>
                </div>
                <div className="">
                    <h2 className='text-gray-600 text-center text-sm font-bold'>Ammount</h2>
                </div>
                <div className="">
                    <h2 className='text-gray-600 text-sm text-center font-bold'>Code</h2>
                </div>

                <div className="">
                    <h2 className='text-gray-600 text-center text-sm font-bold'>Status</h2>
                </div>
            </div>
            {
                userData?.length > 0 ?
                    <div className=' flex flex-col gap-2  mt-2'>
                        {userData.filter((menu => {
                            if (searchTerm == "") {
                                return menu
                            } else if (menu.title.toLowerCase().includes(searchTerm.toLowerCase()) || menu.user_name.toLowerCase().includes(searchTerm.toLowerCase()) || menu.status.toLowerCase().includes(searchTerm.toLowerCase())) {
                                return menu
                            }
                        })).map((data, i) => <DiscountCard
                            key={i}
                            index={i}
                            data={data} >
                        </DiscountCard>)
                        }
                    </div>
                    :
                    <p className='flex items-center justify-center h-96 w-full text-3xl bg-white font-bold text-gray-300'>No coupon available !</p>

            }
        </div>
    )
}

export default Discount