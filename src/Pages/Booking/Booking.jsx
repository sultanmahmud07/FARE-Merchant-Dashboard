import { useState } from "react";
import { Link } from 'react-router-dom';
import BookingCard from "./BookingCard/BookingCard";

const Booking = () => {
    const allBookings = [
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            user_id: 78364836,
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Pending",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            user_id: 78364836,
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Completed",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            user_id: 78364836,
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Cencle",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            user_id: 78364836,
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Pending",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            user_id: 78364836,
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Cencle",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            user_id: 78364836,
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Pending",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            user_id: 78364836,
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Completed",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            user_id: 78364836,
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Completed",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            user_id: 78364836,
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Pending",

        },
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            user_id: 78364836,
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Completed",

        },
    ]
    return (
        <div>
            <div className="grid grid-cols-1 gap-3 mt-4">
                {
                    allBookings.map((booking, index) => <BookingCard
                        key={index}
                        index={index}
                        bookingData={booking}
                    ></BookingCard>)
                }
            </div>

            {/* <div className="overflow-x-auto">
                <table className="table table-compact w-full">
                    <thead>
                        <tr className="text-gray-500">
                            <th>No:</th>
                            <th>Order Id</th>
                            <th>Service</th>
                            <th>Name</th>
                            <th>Order date</th>
                            <th>Status</th>
                            <th>Amount</th>

                        </tr>
                    </thead>
                    <tbody>

                        {
                            allBookings.map((allBooking, i) => {
                                return (
                                    <tr key={i}>
                                        <th>{i + 1}</th>
                                        <td><Link to={`/booking/${i + 1}`} className="hover:text-blue-600 font-semibold">{allBooking.order_id}</Link></td>
                                        <td>{allBooking.title}</td>
                                        <td>{allBooking.user_name}</td>
                                        <td >{allBooking.date}</td>
                                        <td><span className={`${allBooking.status === "Cencle" ? "text-red-400 bg-red-100 block text-center mx-2 rounded-3xl font-bold" : ""} ${allBooking.status === "Completed" ? "text-green-500 bg-green-100 block text-center mx-2 rounded-3xl font-bold" : ""} ${allBooking.status === "Pending" ? "text-orange-400 bg-orange-100 block text-center mx-2 rounded-3xl font-bold" : ""}`}>{allBooking.status}</span></td>
                                        <td >$ 120</td>
                                    </tr>
                                )
                            })
                        }


                    </tbody>

                </table>
            </div> */}
        </div>
    )
}

export default Booking;