import React from 'react'
import { toast } from 'react-hot-toast'

const ProfileDataForm = ({setUpdate}) => {


    const handleClose = () => {
        setUpdate(true)
    }

    const handleProfile = (event) => {
        event.preventDefault()
        const form = event.target; 
        const fastName = form.fastName.value;
        const lastName = form.lastName.value;
        const gender = form.gender.value;
        const maritalStatus = form.maritalStatus.value;
        const phoneNum = form.phoneNum.value;
        const parsonalNum = form.parsonalNum.value;
        const presentAdd = form.presentAdd.value;
        const permanentAdd = form.permanentAdd.value;
        const partnerData = {
            fastName,
            lastName,
            gender,
            maritalStatus,
            phoneNum,
            parsonalNum,
            permanentAdd,
            presentAdd
        }
        toast.success('Your Information Update Successfull!')
        setUpdate(true)

        console.log(partnerData)

    }
    return (
        <form onSubmit={handleProfile} className='my-5'>
            <div className="bg-white rounded-xl shadow-xl relative">
                <h5 className="add_h_d_heater font-bold py-3 p-5 bg-[#F9FAFD] text-gray-800 text-xl">Update your profile informatinon</h5>
                <div className="input_container p-5">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 gap-x-8 ">
                        <div className="form-control w-full">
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
                        <div className="form-control  w-full">
                            <label className="label">
                                <span className="label-text">Marital Status</span>
                            </label>
                            <select name='maritalStatus' className="select font-normal w-full select-sm input-bordered">
                                <option>Single</option>
                                <option>Married</option>

                            </select>
                        </div>
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Phone Number (offial)</span>
                            </label>
                            <input name='phoneNum' type="text" placeholder="enter your number" className="input input-sm   input-bordered w-full" />
                        </div>
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Phone Number (parsonal)</span>
                            </label>
                            <input name='parsonalNum' type="text" placeholder="enter your number" className="input input-sm   input-bordered w-full" />
                        </div>
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Present Address</span>
                            </label>
                            <input name='presentAdd' type="text" placeholder="address" className="input input-sm   input-bordered w-full" />
                        </div>
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Permanent Address</span>
                            </label>
                            <input name='permanentAdd' type="text" placeholder="address" className="input input-sm   input-bordered w-full" />
                        </div>
                    </div>
                    {/* upload image input fild */}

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