import React from 'react'
import SingleUser from './SingleUser/SingleUser'

const User = () => {
    const userData = [
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 250,
            mathod: "Bkash",
            status: "Recevie",
            details: "Details"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 250,
            mathod: "Bkash",
            status: "Payment",
            details: "Details"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 250,
            mathod: "Bkash",
            status: "Recevie",
            details: "Details"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 250,
            mathod: "Bkash",
            status: "Payment",
            details: "Payment"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 250,
            mathod: "Bkash",
            status: "Recevie",
            details: "Details"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 250,
            mathod: "Bkash",
            status: "Recevie",
            details: "Payment"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 250,
            mathod: "Bkash",
            status: "Recevie",
            details: "Details"

        },
        {
            user_name: "Jack Dawson",
            user_email: "jack@gmail.com",
            user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
            user_id: "25014287",
            date: "01 March 2023",
            time: "At 7:21 PM",
            invoice_id: "OP01214784",
            amount: 250,
            mathod: "Bkash",
            status: "Payment",
            details: "Payment"

        },
    ]
    return (
        <div className='bg-white'>
            <div className="bg-white px-5 p-2 flex items-center">
                <h2 className="text-gray-600 text-xl font-bold w-1/4">Your Guest</h2>
               <div className="flex items-center justify-center w-full w-3/4">
               <div className="relative h-[24px]">
                    <input type="text" placeholder="search" className="input p-3 shadow input-xs w-full pr-16" />
                    {/* <button className="btn  absolute top-0 right-0 h-full rounded-l-none"></button> */}
                </div>
               </div>
            </div>
            <div class="grid grid-cols-2 lg:grid-cols-5 w-full bg-[#EDF2F9] px-5 shadow-md py-2 mt-2">
                <div className="">
                    <h2 className='text-gray-600 text-sm font-bold'>Name/Email</h2>
                </div>
                <div className="">
                    <h2 className='text-gray-600 text-sm font-bold'>Location</h2>
                </div>
                <div className="">
                    <h2 className='text-gray-600 text-sm font-bold'>Phone Number</h2>
                </div>
                <div className="">
                    <h2 className='text-gray-600 text-sm font-bold'>User Id</h2>
                </div>
                <div className="">
                    <h2 className='text-gray-600 text-sm font-bold'>Order Id</h2>
                </div>
                {/* <div className="">
                    <h2 className='text-gray-600 text-sm font-bold'>Status</h2>
                </div> */}
            </div>
            <div className=' flex flex-col gap-2 px-5 mt-2'>
                {
                    userData.map((data, i) => <SingleUser
                        key={i}
                        index={i}
                        data={data} >
                    </SingleUser>)
                }
            </div>
        </div>
    )
}

export default User