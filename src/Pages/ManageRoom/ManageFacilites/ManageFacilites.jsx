import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

const ManageFacilites = () => {
    const [addFacility, setAddFacility] = useState('')
    const facilities = [
        {
            id: 1,
            name: 'Bedroom',
            items: ["In-Room Safe", "Air Conditioning", "Blankets", "Fan"]
        },
        {
            id: 2,
            name: 'Media & Technology',
            items: ["Wi-Fi", "Cable TV", "Internet", "TV"]
        },
        {
            id: 3,
            name: 'Car Services',
            items: ["Car Rental", "Security", "Washing"]

        },
        {
            id: 4,
            name: 'Bathroom',
            items: ["Toiletries", "Bathroom", "Towels"]
        },
        {
            id: 5,
            name: 'Food & Drink',
            items: ["Free Welcome Drink", "Free Bottled Water", "Free Coffe",]
        },
        {
            id: 6,
            name: 'Others',
            items: ["Wheelchair Friendly", "Housekeeping", "Disability-friendly Bathroom", "Room Service"]
           
        },
    ]

    const handleAddFacilityState = (event) => {
        setAddFacility(event.target.value)
    }
    const handleAddFacility = (event) => {
        event.preventDefault();
       toast.success("Your Facility add request success!")
        // console.log(addFacility)
    }
    return (
        <div className="bg-white  shadow-xl rounded-xl">
            <h5 className="add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-5  text-lg">Add Room Facilities</h5>
            <div className="facilities-container grid grid-cols-1 md:grid-cols-2 gap-8 p-5">

                {
                    facilities.map((facilite, i) => {
                        return (
                            <div key={i} className="shadow-lg p-2  rounded-md">
                                <p className="font-bold text-sm mt-2">{facilite.name}</p>
                                <div className="">
                                    {
                                        facilite.items.map((item, i) => {
                                            return (
                                                <div key={i} className="form-control w-full">
                                                    <label className="cursor-pointer justify-start gap-3 label">
                                                        <input type="checkbox" checked className="toggle toggle-xs toggle-primary" />
                                                        <span className="label-text">{item}</span>
                                                    </label>
                                                </div>
                                            )
                                        })
                                    }
                                    {/* <div className="relative">
                                        <input  onChange={handleAddFacilityState} name="facility" type="text" placeholder="request for add" className="input input-xs input-bordered outline-none f_input w-full pr-16" />
                                        <button  onClick={handleAddFacility} className=" bg-blue-300 input-xs absolute top-0 right-0 f_btn rounded-l-none cursor-pointer">Add</button>
                                    </div> */}
                                    
                                </div>
                            </div>
                        )
                    })
                }

            </div>

        </div>
    )
}

export default ManageFacilites;