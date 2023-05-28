import { Link } from "react-router-dom";


const AllOrder = () => {
    const allBookings = [
        {
            order_id: "#34567434",
            title: "Single Room with Belconi",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            status: "Complete",

        },
        {
            order_id: "#34567434",
            title: "Single Room with Belconi",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            status: "Pending",

        },
        {
            order_id: "#34567434",
            title: "Single Room with Belconi",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            status: "Complete",

        },
        {
            order_id: "#34567434",
            title: "Single Room with Belconi",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            status: "Pending",

        },
        {
            order_id: "#34567434",
            title: "Single Room with Belconi",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            status: "Complete",

        },
        {
            order_id: "#34567434",
            title: "Single Room with Belconi",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            status: "Cencle",

        },
        {
            order_id: "#34567434",
            title: "Single Room with Belconi",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            status: "Complete",

        },
        {
            order_id: "#34567434",
            title: "Single Room with Belconi",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            status: "Cencle",

        },
        {
            order_id: "#34567434",
            title: "Single Room with Belconi",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            status: "Complete",

        },
        {
            order_id: "#34567434",
            title: "Single Room with Belconi",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            status: "Complete",

        },
        {
            order_id: "#34567434",
            title: "Single Room with Belconi",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            status: "Pending",

        },
        {
            order_id: "#34567434",
            title: "Single Room with Belconi",
            user_name: "Sultan Mahmud",
            user_name: "sulan07@gmail.com",
            phone_no: "01788910765",
            date: "26-05-23",
            status: "Pending",

        },
    ]
    return(
        <div>

        <div className="overflow-x-auto">
            <table className="table table-compact w-full">
                <thead>
                    <tr className="text-gray-500">
                        <th>No:</th>
                        <th>Order Id</th>
                        <th>Service</th>
                        <th>Name</th>
                        {/* <th>Phone No</th> */}
                        <th>Order date</th>
                        <th>Status</th>
                        <th>Amount</th>
                        {/* <th>Location</th> */}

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
                                    {/* <td>{allBooking.phone_no}</td> */}
                                    <td >{allBooking.date}</td>
                                    <td><span className={`${ allBooking.status === "Cencle" ? "text-red-400 bg-red-100 block text-center mx-2 rounded-3xl font-bold" : ""} ${ allBooking.status === "Complete" ? "text-green-500 bg-green-100 block text-center mx-2 rounded-3xl font-bold" : ""} ${ allBooking.status === "Pending" ? "text-orange-400 bg-orange-100 block text-center mx-2 rounded-3xl font-bold" : ""}`}>{allBooking.status}</span></td>
                                    <td >$ 120</td>
                                </tr>
                            )
                        })
                    }


                </tbody>

            </table>
        </div>
    </div>
    )
}
export default AllOrder;