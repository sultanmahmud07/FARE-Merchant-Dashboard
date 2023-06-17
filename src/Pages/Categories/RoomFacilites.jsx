import { useContext, useEffect, useState } from "react";
import BASEURL from "../../../Constants";
import { AuthContext } from "../../context/AuthProvider";


const RoomFacilites =  ({facilitiesData}) => {
// const [facilitie, setFacilitie] = useState();
const {loading, setLoading} = useContext(AuthContext)
const handleFacilityAdd = (facilite, item) => {
console.log(facilite)
// console.log(item)
// const hotelId = 
}

        
        
// console.log(facilitiesData)
    return (
        <div className="bg-white shadow-xl rounded-xl">
            <h5 className="add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-5  text-lg">Add Room Facilities</h5>
           {
            facilitiesData &&  <div className="facilities-container grid grid-cols-1 md:grid-cols-2 gap-8 p-5">

            {
                facilitiesData?.map((facilite, i) => {
                    return (
                        <div key={i} className="shadow-lg p-2  rounded-md">
                            <p className="font-bold text-sm mt-2">{facilite.title}</p>
                            <div className="">
                                {
                                    facilite.facility_item.map((item, i) => {
                                        return (
                                            <div key={i} className="form-control w-full">
                                                <label onClick={() => handleFacilityAdd(facilite, item)} className="cursor-pointer justify-start gap-3 label">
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