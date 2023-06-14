import { useState } from "react";


const RoomFacilites = () => {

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

    return (
        <div className="bg-white shadow-xl rounded-xl">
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
                                                        <input type="checkbox" className="toggle toggle-xs toggle-primary" />
                                                        <span className="label-text">{item}</span>
                                                    </label>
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

        </div>
    )
}

export default RoomFacilites;