import { useParams } from "react-router-dom";

const BookingDetails = () => {
    const {id} = useParams()
    return(
        <div className="bookin_details">
            details id: {id}
        </div>
    )
}
export default BookingDetails;