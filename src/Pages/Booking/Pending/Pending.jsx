import { Link } from "react-router-dom";
import BookingCard from "../BookingCard/BookingCard";

const Pending = () => {
    const allPending = [
        {
            order_id: "#34567434",
            price: 459,
            title: "Single Room with Belconi",
            room_img: "https://www.imghoteles.com/wp-content/uploads/sites/1709/nggallery/desktop-pics//2_lucero.jpg",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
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
            phone_no: "01788910765",
            date: "26-05-23",
            check_in: "31-05-2023",
            check_out: "05-06-2023",
            status: "Pending",

        }
    ]
    return(
        <div>

<div className="grid grid-cols-1 gap-1 mt-4">
                {
                    allPending.map((pending, index) => <BookingCard
                        key={index}
                        index={index}
                        bookingData={pending}
                    ></BookingCard>)
                }
            </div>
    </div>
    )
}
export default Pending;