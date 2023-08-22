import { useState } from "react";
import axios from 'axios';
import BASEURL from "../../../../Constants";
import { useEffect } from "react";

const ManageFacilites = ({setChangeFacilities, room_facility, facilitiesData }) => {
    const [selectedFacilities, setSelectedFacilities] = useState([]);
    // const [facilitiesData, setFacilitiesData] = useState(null);


    //=====================================================
    //        Global FacilitiesDAta Fetch api here 
    //======================================================
    // useEffect(() => {
    //     fetchFacilitiesData();
    // }, []);
    // const fetchFacilitiesData = async () => {
    //     try {
    //         const response = await axios.get(`${BASEURL}/partner/partner-facility`, {
    //             headers: {
    //                 Accept: 'application/json',
    //                 'Content-Type': 'application/json',
    //                 Authorization: 'Bearer ' + localStorage.getItem('token'),
    //             },
    //         });
    //         setFacilitiesData(response.data);
    //     } catch (error) {
    //         throw new Error(error.response.data.message);
    //     }
    // };

    //=====================================================
    //       This code for selected new facilities   
    //======================================================
    const handleFacilityAdd = (item) => {
        setChangeFacilities(true)
        // const { id, facility_id } = item;
        // const isItemAlreadySelected = selectedFacilities.some(
        //     (facility) =>
        //         facility.facility_item_id === id && facility.facility_id === facility_id
        // );
        // if (!isItemAlreadySelected) {
        //     const newSelectedFacilities = [
        //         ...selectedFacilities,
        //         { facility_item_id: id, facility_id },
        //     ];
        //     setSelectedFacilities(newSelectedFacilities);
        // }

    };

    const facilityItemIds = room_facility.map(item => item.facility_item_id);

    // console.log("Globle Facilites",facilitiesData)
    // console.log("Already Selected Facilites",facilityItemIds)
    // console.log("Now Selected Data", selectedFacilities)
    return (
        <div className="bg-white shadow-xl rounded-xl">
            <h5 className="add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-5  text-lg">Add Room Facilities</h5>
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
                                                            <input type="checkbox" checked={isFacilityInRoom} className="toggle toggle-xs toggle-primary" />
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