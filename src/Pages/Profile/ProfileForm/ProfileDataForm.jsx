import React, { useState } from 'react'
import { LuImagePlus } from 'react-icons/lu';
import { toast } from 'react-hot-toast'

const ProfileDataForm = ({ ProfileInfo, setUpdate, handleProfileInfoAdd }) => {
    const { address, gender, image, personal_contact } = ProfileInfo.profile[0];
    // console.log(ProfileInfo)

    const handleClose = () => {
        setUpdate(true)
    }
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setSelectedImage(file);
        setPreviewImage(URL.createObjectURL(file));
    };

    const handleProfileData = async (event) => {
        event.preventDefault()
        const form = event.target;
        // const fastName = form.fastName.value;
        // const lastName = form.lastName.value;
        const gender = form.gender.value;
        // const phoneNum = form.phoneNum.value;
        const parsonalNum = form.parsonalNum.value;
        // const roll = form.roll.value;
        const permanentAdd = form.permanentAdd.value;
        const partnerData = {
            // fastName,
            // roll,
            // lastName,
            gender,
            phone: parsonalNum,
            address: permanentAdd,
            // image: "https://t3.ftcdn.net/jpg/02/00/90/24/360_F_200902415_G4eZ9Ok3Ypd4SZZKjc8nqJyFVp1eOD6V.jpg"
        }
        handleProfileInfoAdd(partnerData)



    }
    return (
        <form onSubmit={handleProfileData} className='my-5'>
            <div className="bg-white rounded-xl shadow-xl relative">
                <h5 className="add_h_d_heater font-bold py-3 p-5 bg-[#F9FAFD] text-gray-800 text-xl">Update your profile informatinon</h5>
                <div className="input_container p-5">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 gap-x-8 ">
                        {/* <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Fast Name</span>
                            </label>
                            <input name='fastName' type="text" placeholder="write fast name" className="input input-sm   input-bordered w-full" />
                        </div>
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Last Name</span>
                            </label>
                            <input name='lastName' type="text" placeholder="write last name" className="input input-sm   input-bordered w-full" />
                        </div> */}
                        {/* <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Phone Number (offial)</span>
                            </label>
                            <input name='phoneNum' type="text" placeholder="enter your number" className="input input-sm   input-bordered w-full" />
                        </div> */}

                        {/* <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Roll in this property</span>
                            </label>
                            <input name='roll' type="text" placeholder="enter your number" className="input input-sm   input-bordered w-full" />
                        </div> */}
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Email Address</span>
                            </label>
                            <input readOnly defaultValue={ProfileInfo.email} name='email' type="email" placeholder="Email" className="input input-sm   input-bordered w-full" />
                        </div>
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Phone Number (parsonal)</span>
                            </label>
                            <input defaultValue={ProfileInfo.name} name='parsonalNum' type="text" placeholder="enter your number" className="input input-sm   input-bordered w-full" />
                        </div>
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text"> Gender</span>
                            </label>
                            <select name='gender' className="select font-normal w-full select-sm input-bordered ">
                                <option>Male</option>
                                <option>Female</option>

                            </select>
                        </div>
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Address</span>
                            </label>
                            <input defaultValue={address} name='permanentAdd' type="text" placeholder="address" className="input input-sm   input-bordered w-full" />
                        </div>
                    </div>
                </div>
                <div className=" w-full flex justify-end top_border mt-6">
                    <div className="flex w-full md:w-1/4 gap-6 my-10">
                        <button type='button' onClick={handleClose} className='profile_close_btn px-6 py-2'>Close</button>
                        <input className="profile_save_btn px-6 py-2" type="submit" value="Save"></input>
                    </div>
                </div>
            </div>
        </form>
    )
}

export default ProfileDataForm