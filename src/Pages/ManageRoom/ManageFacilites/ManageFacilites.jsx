import { useState } from "react";
import axios from 'axios';
import BASEURL from "../../../../Constants";
import { LuDatabaseBackup } from 'react-icons/lu';
import { useEffect } from "react";

const ManageFacilites = ({setChangeFacilities, room_facility, facilitiesData, selectedFacilities, setSelectedFacilities }) => {
    // const [selectedFacilities, setSelectedFacilities] = useState([...room_facility]);


   //=====================================================
    //       This code for Reset facilities   
    //======================================================
    const handleResetFacilities = () =>{
        console.log(room_facility)
    }

 useEffect(() => {
    setSelectedFacilities([...room_facility])
 },[])
    //=====================================================
    //       This code for selected new facilities   
    //======================================================
    const handleFacilityAdd = (item) => {
        setChangeFacilities(true);
        const { id, facility_id } = item;
        
        const isItemAlreadySelected = selectedFacilities.some(
            (facility) =>
                facility.facility_item_id === id && facility.facility_id === facility_id
        );
    
        // if (isItemAlreadySelected) {
        //     // If the item is already selected, remove it from selectedFacilities
        //     const updatedSelectedFacilities = selectedFacilities.filter(
        //         (facility) =>
        //             !(facility.facility_item_id === id && facility.facility_id === facility_id)
        //     );
        //     setSelectedFacilities(updatedSelectedFacilities);
        // }
         if (!isItemAlreadySelected) {
            // If the item is not selected, add it to selectedFacilities
            const newSelectedFacilities = [
                ...selectedFacilities,
                { facility_item_id: id, facility_id },
            ];
            setSelectedFacilities(newSelectedFacilities);
        }
        
    };

    const facilityItemIds = room_facility.map(item => item.facility_item_id);

    // console.log("Now Selected Data", selectedFacilities)
    return (
        <div className="bg-white shadow-xl rounded-xl">
                       <h5 className="add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-5 flex justify-between items-center  text-lg"><span>Add Room Facilities</span> <span className="text-xl text-blue-400 cursor-pointer" onClick={() => handleResetFacilities()}><LuDatabaseBackup/></span></h5>
            {
                facilitiesData &&
                <div className="facilities-container grid grid-cols-1 md:grid-cols-2 gap-8 p-5">
                    {
                        facilitiesData?.map((facilite, i) => {
                            return (
                                <div key={i} className="shadow-lg p-2  rounded-md">
                                    <p className="font-bold text-sm mt-2">{facilite.title}</p>
                                    <div className="">
                                        {
                                            facilite.facility_items.map((item, i) => {
                                                const isFacilityInRoom = facilityItemIds.includes(item.id);
                                                // console.log('hello imran  ', isFacilityInRoom)
                                                return (
                                                    <div key={i} className="form-control w-full">
                                                        <label onClick={() => {
                                                            handleFacilityAdd(item);
                                                        }} className="cursor-pointer justify-start gap-3 label">
                                                            <input type="checkbox" defaultChecked={isFacilityInRoom}  className="toggle toggle-xs toggle-primary" />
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

export default ManageFacilites;