import React, { useEffect } from 'react'
import { useState } from 'react';
import DatePicker from "react-datepicker";
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import Loader from '../../Shared/Loader/Loader';
import { BsListCheck } from 'react-icons/bs';
import { TfiReload } from "react-icons/tfi";
import BASEURL from '../../../../Constants';
import { Link, useParams } from 'react-router-dom';
import "react-datepicker/dist/react-datepicker.css";

const EditCoupon = () => {
  const [status, setStatus] = useState(true);
  const [CouponFor, setCouponFor] = useState("All Guest");
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [coupon, setCoupon] = useState('');
  const [isDisplay, setIsDisplay] = useState(true);
  const hotelId = localStorage.getItem("hotelId")
  const { id } = useParams()

  const { data: defaultCoupon = [], refetch, isLoading } = useQuery({
    queryKey: ['bookingDetails'],
    queryFn: async () => {
      try {
        const response = await axios.get(`${BASEURL}/partner/get-coupon/${id}`, {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: localStorage.getItem('token'),
          },
        });
        return response.data;
      } catch (error) {
        console.log(error)
        throw error;
      }
    },
  });
  // Update state when data changes
  useEffect(() => {
    if (defaultCoupon?.data) {
      setCoupon(defaultCoupon.data.code || "");
      setCouponFor(defaultCoupon.data.CouponFor || "All Guest");
      setStatus(defaultCoupon.data.status === "active");
      setIsDisplay(defaultCoupon.data.isDisplay);
  
      // Parse the date string from "dd/MM/yyyy" to a valid Date object
      const parseDate = (dateStr) => {
        const [day, month, year] = dateStr.split('/');
        return new Date(`${year}-${month}-${day}`);
      };
  
      const startDateValue = parseDate(defaultCoupon.data.startDate);
      const endDateValue = parseDate(defaultCoupon.data.endDate);
  
      setStartDate(isNaN(startDateValue.getTime()) ? new Date() : startDateValue);
      setEndDate(isNaN(endDateValue.getTime()) ? new Date() : endDateValue);
    }
  }, [defaultCoupon]);
  
  
  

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

  const handleUpdateCouponInfo = async (event) => {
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
    try {
      const response = await axios.patch(`${BASEURL}/partner/update-coupon/${id}`, data, {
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
      refetch()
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
  console.log("Start Date from API:", isDisplay);
  console.log("End Date from API:", defaultCoupon.data.isDisplay);
  
  return (
    <div className=''>
      <div className="bg-white shadow-md rounded-md  px-5 p-3 flex justify-between gap-5 items-center">
        <h2 className="text-gray-600 text-xl font-bold ">Manage Discount</h2>
        <div className="flex text-sm items-center justify-end w-[350px] text-gray-600 font-semibold">
          <Link to={"/coupon"}
            className={`px-2}`}

          >
            <h2 className='flex items-center justify-center gap-2 '> <span className='text-blue-400 font-bold text-xl'><BsListCheck /></span>All Coupons</h2>

          </Link>
        </div>
      </div>
      <form onSubmit={handleUpdateCouponInfo} className='bg-white mt-2 rounded'>
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="shadow-md bg-white  p-4 rounded-md">
            <h2 className='text-xl font-semibold text-gray-700 py-2'>Give coupon details:</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ">
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text">Coupon Name</span>
                </label>
                <input
                defaultValue={defaultCoupon?.data?.name}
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
                <input defaultValue={defaultCoupon?.data?.discAmount}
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
                <span className="label-text">Spacial note (trams/conditions)</span>
              </label>
              <textarea defaultValue={defaultCoupon?.data?.note} name='description' className="textarea textarea-bordered w-full textarea-xs" placeholder="Description"></textarea>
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
                  <option disabled>Custom Guest</option>
                </select>
              </div>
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
                <div className="w-full"><DatePicker className='w-full' selected={endDate}  dateFormat="dd/MM/yyyy" onChange={(date) => setEndDate(date)} /></div>
              </div>
            </div>

            <div className="form-control mt-6">

            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="cursor-pointer justify-start items-center gap-5 label">
                <span className="label-text">Status:</span>
                <input defaultChecked={defaultCoupon?.data?.status == "active"} onClick={() => setStatus(!status)} type="checkbox" className="toggle toggle-sm toggle-success" />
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
              <input className="bg-blue-400  w-full hover:bg-blue-600 transition cursor-pointer text-white font-bold rounded-md shadow-md px-6 py-2" type="submit" value="Update Now"></input>
              <Link to={"/coupon"} className="border mt-3 border-red-500  w-full hover:bg-red-100 transition cursor-pointer text-red-500 font-bold rounded-md shadow-md px-6 py-2 block text-center">Back</Link>
            </div>
          </div>

        </div>
      </form>
    </div>
  )
}

export default EditCoupon;