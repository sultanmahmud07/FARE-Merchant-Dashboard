import React from 'react'
import { useState } from 'react';
import DatePicker from "react-datepicker";
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import Loader from '../../Shared/Loader/Loader';
import { CiMail } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { TfiReload } from "react-icons/tfi";
import "react-datepicker/dist/react-datepicker.css";
import BASEURL from '../../../../Constants';

const AddCoupon = () => {
  const [status, setStatus] = useState(true);
  const [CouponFor, setCouponFor] = useState("All Guest");
  const [searchUser, setSearchUser] = useState("");
  const [selectUser, setSelectUser] = useState([]);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [coupon, setCoupon] = useState('');
  const [isDisplay, setIsDisplay] = useState(true);
  const hotelId = localStorage.getItem("hotelId")

  // <<<<<<<<< All Hotel Data Received >>>>>>>>>>
  const { data: allUsers = [], isLoading } = useQuery({
    queryKey: ['allUsers'],
    queryFn: async () => {
      const response = await axios.get(`${BASEURL}/partner/users`,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: localStorage.getItem("token")
          }
        }
      )
      return response.data;
    }
  })
  // console.log(allUsers)
  const generateCoupon = () => {
    const length = 8; // You can adjust the length of the coupon as needed
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let generatedCoupon = '';

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      generatedCoupon += characters.charAt(randomIndex);
    }

    // Capitalize the coupon
    generatedCoupon = generatedCoupon.toUpperCase();
    setCoupon(generatedCoupon);

  };

  const handleAddCoupon = async (event) => {
    // setIsLoading(true)
    event.preventDefault()
    const form = event.target;
    const title = form.title.value;
    const type = form.type.value;
    const amount = form.amount.value;
    const typeOfValue = form.discType.value;
    const code = form.coupon_code.value;
    const limit = form.limit.value;
    const description = form.description.value;
    const dateObject = new Date(startDate);
    const dateObject2 = new Date(endDate);

    // Format the date
    const formattedDate = `${dateObject.getDate().toString().padStart(2, '0')}/${(dateObject.getMonth() + 1).toString().padStart(2, '0')}/${dateObject.getFullYear()}`
    const formattedDate2 = `${dateObject2.getDate().toString().padStart(2, '0')}/${(dateObject2.getMonth() + 1).toString().padStart(2, '0')}/${dateObject2.getFullYear()}`

    const data = {
      name: title,
      type: type,
      discType: typeOfValue,
      discAmount: amount,
      code: code,
      limit: limit,
      hotelId: hotelId,
      startDate: formattedDate,
      endDate: formattedDate2,
      customUser: [],
      isDisplay: isDisplay,
      status: status ? "active" : "inactive",
      note: description

    }
    console.log(data)

    try {
      const response = await axios.post(`${BASEURL}/partner/add-coupon`, data, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: localStorage.getItem("token")
        }
      });
      if (response.data.errorMessages && response.data.errorMessages.length > 0) {
        // Display each error message
        response.data.errorMessages.forEach(errorMessage => {
          toast.error(`${errorMessage}`);
        });
      } else {
        // If there are no error messages, display success message
        toast.success(`${response.data.message}`);
      }

      console.log(response);
      // setIsLoading(false)
      return response.data;
    } catch (error) {
      console.log(error.response.data);
      toast.error(`${error.response.data.message}`)
      throw new Error(error.response.data.message);
    }
  }




  if (isLoading) {
    return <Loader></Loader>
  }
  // console.log("user:", isDisplay)
  return (
    <div className='bg-white mt-2 rounded'>
      <form onSubmit={handleAddCoupon} className=''>
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="shadow-md bg-white  p-4 rounded-md">
            <h2 className='text-xl font-semibold text-gray-700 py-2'>Give coupon details:</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ">
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text">Coupon Name</span>
                </label>
                <input
                  name='title' required type="text" placeholder="coupon name" className="input input-sm   input-bordered w-full" />
              </div>
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text">Coupon Type</span>
                </label>
                <select name='type' className="select font-normal w-full select-sm input-bordered ">
                  <option value="defense">Defense</option>
                  <option value="membership"> Membership</option>
                  <option value="general"> General</option>
                </select>
              </div>
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text">Amount</span>
                </label>
                <input
                  name='amount' required type="text" placeholder="amount" className="input input-sm   input-bordered w-full" />
              </div>
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text">Type</span>
                </label>
                <select name='discType' className="select font-normal w-full select-sm input-bordered ">
                  <option value="fixedAmount">Fixed amount</option>
                  <option value="percent"> Percent (%)</option>
                </select>
              </div>
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text">Limit</span>
                </label>
                <select name='limit' className="select font-normal w-full select-sm input-bordered ">
                  <option value="">Unlimited</option>
                  <option value="1"> One Time</option>
                  <option value="2"> Two Time</option>
                  <option value="3"> Three Time</option>
                </select>
              </div>
              <div className="form-control w-full">
                <p className="label justify-between items-center">
                  <span className="label-text">Coupon Code (option)</span>
                  <button type='button' className='' onClick={() => generateCoupon()}><TfiReload /></button>
                </p>
                <input
                  name='coupon_code' defaultValue={coupon} type="text" placeholder="coupon code" className="input input-sm   input-bordered w-full" />
              </div>

            </div>
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Spacial note ((trams/conditions))</span>
              </label>
              <textarea name='description' className="textarea textarea-bordered w-full textarea-xs" placeholder="Description"></textarea>
            </div>
          </div>
          <div className="shadow-md bg-white  p-4 rounded-md relative">
            <h2 className='text-xl font-semibold text-gray-700 py-2'>More Details:</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ">
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text">Discount For</span>
                </label>
                <select onChange={(e) => setCouponFor(e.target.value)} name='user_for' className="select font-normal w-full select-sm input-bordered ">
                  <input
                    name='code' type="text" placeholder="coupon code" className="input input-sm   input-bordered w-full" />
                  <option value={""}>All Guest</option>
                  <option>Custom Guest</option>
                </select>
              </div>
              {
                CouponFor == "Custom Guest" &&
                <>
                  {
                    selectUser ?
                      <div className="form-control w-full">
                        <label className="label">
                          <span className="label-text">Selected Guest</span>
                        </label>
                        <li className='bg-green-100 p-1 px-2 flex flex-col rounded relative'>
                          <span onClick={(e) => { setSelectUser("") }} className='absolute text-white text-xs cursor-pointer top-1 right-1 bg-red-400 rounded-full w-3 h-3 flex items-center justify-center'>  <IoMdClose /></span>
                          <span className='flex items-center text-xs capitalize font-semibold gap-1'><CiUser />{selectUser?.name}</span> <span className='text-xs text-gray-500 flex items-center gap-1'><CiMail /> {selectUser?.email}</span>
                        </li>
                      </div>
                      :
                      <div className="form-control w-full">
                        <label className="label">
                          <span className="label-text">Select Guest Name</span>
                        </label>
                        <input onChange={(e) => setSearchUser(e.target.value)} name='code' type="text" placeholder="Search Name/Email" className="input input-sm   input-bordered w-full" />
                        {
                          allUsers?.data[0]?.name ?
                            <div className=" shadow-md rounded-md p-2">
                              <ul className='flex flex-col gap-0 font-semibold text-xs'>
                                {
                                  allUsers?.data.map((user, i) => {
                                    return (
                                      <li key={user._id} onClick={(e) => { setSelectUser(user) }} className='hover:bg-blue-200 p-2 cursor-pointer flex flex-col'>
                                        <span className='flex items-center gap-1'><CiUser />{user?.name}</span> <span className='text-xs text-gray-500 flex items-center gap-1'><CiMail /> {user?.email}</span>
                                      </li>
                                    )
                                  })
                                }
                              </ul>
                            </div>
                            :
                            <div className=" shadow-md rounded-md p-2">
                              <span className='text-center text-xs w-full'>No Guest Found!</span>
                            </div>
                        }
                      </div>
                  }</>
              }


            </div>
            <div className="mt-3">
              <label className="label">
                <span className="label-text">Expire Date</span>
              </label>
              <div className="flex items-center justify-between">
                <div className="w-full">
                  <DatePicker
                    className='w-full '
                     dateFormat="dd/MM/yyyy"
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                  /></div>
                <div className="w-28 flex items-center justify-center">To</div>
                <div className="w-full">
                  <DatePicker
                   className='w-full'
                    dateFormat="dd/MM/yyyy"
                    selected={endDate}
                     onChange={(date) => setEndDate(date)} 
                     /></div>
              </div>
            </div>

            <div className="form-control mt-6">

            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="cursor-pointer justify-start items-center gap-5 label">
                <span className="label-text">Status:</span>
                <input onClick={() => setStatus(!status)} type="checkbox" className="toggle toggle-sm toggle-success" defaultChecked={status} />
              </label>
              <label className="label justify-start gap-4  font-semibold cursor-pointer items-center">
                <span className="label-text text-sm">Is Display</span>
                <input
                  checked={isDisplay}
                  type="checkbox"
                  className="checkbox border-2 w-5 h-5 me-3 checkbox-success"
                  onClick={() => setIsDisplay(!isDisplay)}
                />

              </label>
            </div>
            <div className=" w-full mt-8">
              <input className="bg-blue-400  w-full hover:bg-blue-600 transition cursor-pointer text-white font-bold rounded-md shadow-md px-6 py-2" type="submit" value="Create"></input>
            </div>
          </div>

        </div>
      </form>
    </div>
  )
}

export default AddCoupon;