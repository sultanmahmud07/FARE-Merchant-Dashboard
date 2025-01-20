import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { HiOutlineEye } from "react-icons/hi2";
import { MdDeleteSweep } from 'react-icons/md';
import { Puff } from 'react-loader-spinner';
import ConfirmationModal from '../../Shared/ConfirmationModal/ConfirmationModal';
import BASEURL from '../../../../Constants';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FaEdit } from "react-icons/fa";

const CouponCard = ({ data , index, loader, refetch,}) => {
    const { _id,  code, endDate, name, limit, discType, startDate, status, discAmount } = data;
    const [deleteLocation, setDeleteLocation] = useState(null)

    const handleDeleteCoupon = async () => {
        try {
            const response = await axios.delete(`${BASEURL}/partner/delete-coupon/${_id}`, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });

            toast.success(`${response.data.message}`)
            setDeleteLocation(null)
            refetch()
            return response.data;
        } catch (error) {
            console.log(error);
            toast.error(`${error?.response?.data?.message}`)
            // throw new Error(error?.response?.data?.message);
        }
    };
    const cencelModal = () => {
        setDeleteLocation(null)
    };

    // <<<<<<<<< ======== Coupon Active function here======  >>>>>>>>>>
         const handleActiveCoupon = async (status, _id) => {
            console.log(status, _id)
            if (status == "active") {
                const data = {
                    status: "inactive"
                }
                try {
                    const response = await axios.patch(`${BASEURL}/partner/update-coupon/${_id}`, data, {
                        headers: {
                            Authorization: localStorage.getItem("token")
                        }
                    });
                    refetch()
                    // console.log(response.data);
                    toast.success("Coupon inactivated!")
                    return response.data;
                } catch (error) {
                    console.log(error.response.data);
                    throw new Error(error.response.data.message);
                }
            } else {
                const data = {
                    status: "active"
                }
                try {
                    const response = await axios.patch(`${BASEURL}/partner/update-coupon/${_id}`, data, {
                        headers: {
                            Authorization: localStorage.getItem("token")
                        }
                    });
                    refetch()
                    // console.log(response.data);
                    toast.success("Coupon Activated!")
                    return response.data;
                } catch (error) {
                    console.log(error.response.data);
                    throw new Error(error.response.data.message);
                }
            }
        }
        
    // console.log(data)
    return (
        <div className="grid px-5 grid-cols-2 md:grid-cols-4 lg:grid-cols-5 w-full bg-white p-2 shadow rounded-lg">
            <div className="flex items-center gap-5">
           <span className='text-gray-600 text-sm font-semibold'>{limit ? limit : "Unlimited"}</span>
            </div>
            
            <div className="">
            <Link to={``}> <span className='text-gray-600 text-sm  font-semibold hover:text-blue-500'>{name}</span></Link>
            </div>
            <div className="flex items-center justify-center">
                <span className='text-gray-600 text-sm  font-semibold'>{discAmount} %</span>
            </div>
            <div className="flex items-center justify-center">
              <Link to={`/coupon/detail/${_id}`}> <span className='text-gray-500 text-xs font-semibold hover:text-blue-500'>{code}</span></Link>
            </div>
            <div className="flex items-center justify-around">
            <Link to={`/coupon/edit/${_id}`}> <span className='font-bold hover:text-blue-500'><FaEdit /></span></Link>
            <Link to={`/coupon/detail/${_id}`}> <span className='font-bold hover:text-blue-500'><HiOutlineEye /></span></Link>
                <label onClick={() => setDeleteLocation(data)} htmlFor="confirmation-modal" className='text-xl cursor-pointer  text-gray-400 hover:text-red-400'><MdDeleteSweep /></label>
                {
                    status == "active" ? <span className='text-xs font-semibold text-green-500'>Active</span> : <span className='text-xs font-semibold text-red-500'>Inactive</span>
                }
                {
                    loader
                        ?
                        <span className='w-7 h-7'> <Puff
                            height="25"
                            width="25"
                            radius={1}
                            color="#4fa94d"
                            ariaLabel="puff-loading"
                            wrapperStyle={{}}
                            wrapperClass=""
                            visible={true}
                        /></span>

                        :

                        <input onClick={() => handleActiveCoupon(status, _id)} type="checkbox" className="toggle toggle-sm toggle-success" defaultChecked={status == "active"} />
                }

            </div>
            {
                deleteLocation && <ConfirmationModal
                    title={`Are you sure you want to delete?`}
                    message={`If you delete ${deleteLocation?.name}. It cannot be undon`}
                    closeModal={cencelModal}
                    successAction={handleDeleteCoupon}
                    successButton={`Delete`}
                    modalData={deleteLocation}
                ></ConfirmationModal>
            }
        </div>
    )
}

export default CouponCard;