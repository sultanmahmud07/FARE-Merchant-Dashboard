import { useState } from "react";
import axios from 'axios';
import BASEURL from "../../../../Constants";
import { LuDatabaseBackup } from 'react-icons/lu';
import { useEffect } from "react";
import Swal from "sweetalert2";

const ManageFacilites = ({ room, room_facility, handleResetFacilities, facilitiesData, selectedFacilities, setSelectedFacilities }) => {
    //=====================================================
    //       This code for selected new facilities   
    //======================================================
    const handleFacilityAdd = ({item, facilityTitle}) => {
        const { name, roomFacility_id } = item;

        // console.log(facilityTitle)

        // Check if the selected item already exists in selectedFacilities
        const isItemAlreadySelected = selectedFacilities.some(
            (facility) =>
                facility.facility_item == name && facility.roomFacility_id == roomFacility_id
        );

        if (!isItemAlreadySelected) {
            const newSelectedFacilities = [
                ...selectedFacilities,
                { facility_item: name, facility_title: facilityTitle, room_id: room?._id },
            ];
            setSelectedFacilities(newSelectedFacilities);
        }
    };
    // =====================================================
    //    <<<<< This code for Hotel Facilites Save  >>>>>
    // =====================================================
    const handleFacilitiesSave = async () => {
        try {
            const response = await axios.post(`${BASEURL}/partner/add-room-facility/${room?._id}`, selectedFacilities,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            // isRefetch()
            // refetch()
            Swal.fire(
                'Good job!',
                `${response.data.message}`,
                'success'
            )
            setSelectedFacilities([])
            setOpenNewBox(false)
            console.log(response.data)
            return response.data;
        }
        catch (error) {
            toast.error(`${error.response.data.message}`, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            console.log(error.response.data)
            throw new Error(error.response.data);
        }
    }
    const facilityItemIds = room_facility.map(item => item.facility_item);

    console.log("New Selected F:", selectedFacilities)
    console.log("Old Facilities:", room?.roomFacilities)
    return (
        <div className="bg-white shadow-xl rounded-xl">
            <h5 className="add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-5 flex justify-between items-center  text-lg"><span>Add Room Facilities</span> <span className="text-xl text-blue-400 cursor-pointer" onClick={() => handleResetFacilities()}><LuDatabaseBackup /></span></h5>
            {
                facilitiesData &&
                <div className="facilities-container grid grid-cols-1 md:grid-cols-2 gap-8 p-5">
                    {
                        facilitiesData?.data?.map((facilite, i) => {
                            return (
                                <div key={i} className="shadow-lg p-2  rounded-md">
                                    <p className="font-bold text-sm mt-2">{facilite.facility_title}</p>
                                    <div className="facility-item-card">
                                        {
                                            facilite.facility_items.map((item, i) => {
                                                const isFacilityInRoom = facilityItemIds?.includes(item?.name);
                                                return (
                                                    <div key={i} className="form-control w-full">
                                                        <label onClick={() => {
                                                            handleFacilityAdd({item, facilityTitle:facilite.facility_title});
                                                        }} className="cursor-pointer justify-start gap-2 label">
                                                           <input type="checkbox" defaultChecked={isFacilityInRoom} className="checkbox checkbox-primary checkbox-xs" />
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

                    <div className="button-tag flex items-end">
                        <button onClick={handleFacilitiesSave} className='btn  bg-blue-500 hover:bg-blue-700 text-white btn-xs border-none'>Save Now</button>
                    </div>
                </div>
            }
        </div>
    )
}

export default ManageFacilites;