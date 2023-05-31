import { useParams } from "react-router-dom";

const BookingDetails = () => {
    const { id } = useParams()
    return (
        <div className="bookin_details">
            <div className="p-5 bg-white rounded-xl shadow-xl my-3">
                <h2>Order Details: #2737</h2>
                <span>April 21, 2019, 5:33 PM</span>
                <div className="flex items-center">
                    <h6>Status: </h6><span className="bg-green-200 text-xs rounded-2xl px-2 font-semibold">Completed</span>
                </div>
            </div>
        </div>
    )
}
export default BookingDetails;