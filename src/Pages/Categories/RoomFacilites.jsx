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
            name: 'Others',
            items: ["Wheelchair Friendly", "Housekeeping", "Disability-friendly Bathroom", "Room Service"]

        },
        {
            id: 4,
            name: 'Bathroom',
            items: ["Toiletries", "Bathroom", "Towels"]
        },
        {
            id: 5,
            name: 'Food & Drink',
            items: ["Free Bottled Water"]
        },
    ]
    return (
        <div className="bg-white rounded-xl">
            <h5 className="add_h_d_heater font-bold bg-green-50 py-3 p-5  text-lg">Add Room Facilities</h5>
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
                                                        <span className="label-text">{item}</span>
                                                        <input type="checkbox" className="toggle toggle-xs toggle-primary" />
                                                    </label>
                                                </div>
                                            )
                                        })
                                    }
                                    <div className="my-2">
                                        <button className="btn btn-success btn-xs text-white">Add Request</button>
                                    </div>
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