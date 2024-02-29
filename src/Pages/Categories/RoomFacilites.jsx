import {  useState } from "react";

const RoomFacilites = ({ facilitiesData, selectedFacilities, setSelectedFacilities }) => {
    // const [selectedFacilities, setSelectedFacilities] = useState([]);

    const handleFacilityAdd = (item) => {
        const { name, facility_title } = item;
        // console.log(item)

        // Check if the selected item already exists in selectedFacilities
        const isItemAlreadySelected = selectedFacilities.some(
            (facility) =>
                facility.facility_item == name && facility.facility_title == facility_title
        );

        if (!isItemAlreadySelected) {
            const newSelectedFacilities = [
                ...selectedFacilities,
                { facility_item: name, facility_title:facility_title },
            ];
            setSelectedFacilities(newSelectedFacilities);
        }
    };

    // console.log("Selected Facility:", selectedFacilities);
    return ( 
        <div className="bg-white shadow-xl rounded-xl">
            <h5 className="add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-5  text-lg">Add Room Facilities</h5>
            {
                facilitiesData &&
                 <div className="facilities-container grid grid-cols-1 md:grid-cols-2 gap-8 p-5">

                    {
                        facilitiesData?.map((facilite, i) => {
                            return (
                                <div key={i} className="shadow-lg p-2  rounded-md pb-2">
                                    <p className="font-bold text-sm mt-2">{facilite.facility_title}</p>
                                    <div className="facility-item-card">
                                        {
                                            facilite.facility_items.map((item, i) => {
                                                return (
                                                    <div key={i} className="form-control w-full">
                                                        <label onClick={() => handleFacilityAdd(item)} className="cursor-pointer justify-start gap-3 label">
                                                            <input type="checkbox" className="toggle toggle-xs toggle-primary" />
                                                            <span className="label-text">{item.name}</span>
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
            }

        </div>
    )
}

export default RoomFacilites;