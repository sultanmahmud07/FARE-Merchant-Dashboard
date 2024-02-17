import React, {  useState } from 'react';
import { FaHotel } from 'react-icons/fa';
import { AiOutlineDollar } from 'react-icons/ai';
import { BsCardChecklist } from 'react-icons/bs';
import { FaUsers } from 'react-icons/fa';
import { GiCarKey } from 'react-icons/gi';
import { BsBookmarkCheck } from 'react-icons/bs';
import { FaLaptopHouse } from 'react-icons/fa';
import "./topItems.css";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import BASEURL from '../../../../Constants';
import Loader from '../../Shared/Loader/Loader';
import TopItemsLoader from '../../Shared/AllPagesLoader/DashboardLoader/TopItemsLoader/TopItemsLoader';
import { format, render, cancel, register } from 'timeago.js';
 
// or
import * as timeago from 'timeago.js';

const TopItems = () => {
    const hotelId = localStorage.getItem("hotelId")
      // <<<<<<<<< DashTop item Data Recived >>>>>>>>>>
  const { data: dashboardTopData = [], refetch, isLoading, error } = useQuery({
    queryKey: ['dashboardTopData'],
    queryFn: async () => {
      try {
        const response = await axios.get(`${BASEURL}/partner/dashboard/${hotelId}`, {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: localStorage.getItem('token'),
          },
        });
        return response.data;
      } catch (error) {
        console.log("Respons:", error?.response)
        throw error;
      }
    },
  });
      // <<<<<<<<< DashTop item Data Recived >>>>>>>>>>
  const { data: todayBooking = [],  isLoading:todayBookingLoading, error:todayBookingError } = useQuery({
    queryKey: ['todayBooking'],
    queryFn: async () => {
      try {
        const response = await axios.get(`${BASEURL}/partner/todays-bookings/${hotelId}`, {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: localStorage.getItem('token'),
          },
        });
        return response.data;
      } catch (error) {
        console.log("Respons:", error?.response)
        throw error;
      }
    },
  });

    console.log(dashboardTopData?.data)
    // console.log(todayBooking.data.periodData[0])
    return (
           <>
           {
            isLoading
            ?
            <div  className="grid grid-cols-4 gap-4">
                <TopItemsLoader></TopItemsLoader>
                <TopItemsLoader></TopItemsLoader>
                <TopItemsLoader></TopItemsLoader>
                <TopItemsLoader></TopItemsLoader>
            </div>
            :
            <div className="grid grid-cols-4 gap-4 ">
                    <div className="col-md-6 col-xl-3">
                        <article className="stat-cards-item shadow-md">
                            <div className="stat-cards-icon primary">
                                <GiCarKey/>
                            </div>
                            <div className="stat-cards-info">
                                <p className="stat-cards-info__num">{dashboardTopData?.data[0]?.totalBooking}</p>
                                <p className="stat-cards-info__title">Total booking</p>
                                <p className="stat-cards-info__progress">
                          <span className="stat-cards-info__profit success"> {dashboardTopData?.data[0]?.totalPrice} </span>
                                    <span className="text-xs">BD Taka</span>
                                </p>
                            </div>
                        </article>
                    </div>
                    <div className="col-md-6 col-xl-3">
                        <article className="stat-cards-item shadow-md">
                            <div className="stat-cards-icon warning">
                               <BsBookmarkCheck/>
                            </div>
                            <div className="stat-cards-info">
                                <p className="stat-cards-info__num">{todayBooking?.data?.periodData[0]?.count}</p>
                                <p className="stat-cards-info__title">Today's booking</p>
                                <p className="stat-cards-info__progress">
                                <span className="stat-cards-info__profit ">
                                <i data-feather="{{ $monthViewCount->increase ? 'trending-up' : 'trending-down' }}" aria-hidden="true"></i>{todayBooking?.data?.periodData[0]?.totalPrice}</span>
                                <span className="text-xs"> BD Taka</span>
                                </p>
                            </div>
                        </article>
                    </div>
                    {/* <div className="col-md-6 col-xl-3">
                        <article className="stat-cards-item shadow-md">
                            <div className="stat-cards-icon purple">
                                <i data-feather="file" aria-hidden="true"></i>
                            </div>
                            <div className="stat-cards-info">
                                <p className="stat-cards-info__num">224</p>
                                <p className="stat-cards-info__title">Monthly booking</p>
                                <p className="stat-cards-info__progress">
                                <span className="stat-cards-info__profit {{ $monthViewCount->increase ? 'success' : 'danger' }}">
                                <i data-feather="{{ $monthViewCount->increase ? 'trending-up' : 'trending-down' }}" aria-hidden="true"></i>16710</span>
                                <span className="text-xs"> Last month</span>
                                </p>
                            </div>
                        </article>
                    </div> */}
                      <div className="col-md-6 col-xl-3">
                        <article className="stat-cards-item shadow-md">
                            <div className="stat-cards-icon purple">
                                <FaLaptopHouse/>
                            </div>
                            <div className="stat-cards-info">
                                <p className="stat-cards-info__num">{dashboardTopData?.data[0]?.totalRoom}</p>
                                <p className="stat-cards-info__title">Total rooms</p>
                                <p className="stat-cards-info__progress">
                                <span className="stat-cards-info__profit {{ $monthViewCount->increase ? 'success' : 'danger' }}">
                                <i data-feather="{{ $monthViewCount->increase ? 'trending-up' : 'trending-down' }}" aria-hidden="true"></i>{dashboardTopData?.data[0]?.totalCategory}</span>
                                <span className="text-xs">Category</span>
                                </p>
                            </div>
                        </article>
                    </div>
                    <div className="col-md-6 col-xl-3">
                        <article className="stat-cards-item shadow-md">
                            <div className="stat-cards-icon success">
                            <FaUsers />
                            </div>
                            <div className="stat-cards-info">
                                <p className="stat-cards-info__num">{dashboardTopData?.data[0]?.totalGuest}</p>
                                <p className="stat-cards-info__title">Total guest</p>
                                <p className="stat-cards-info__progress">
                          <span className="stat-cards-info__profit warning">Last {format(`${dashboardTopData?.data[0]?.hotelCreatedDate?.createdAt}`, 'en_US')}</span>
                                    <span className="text-xs"></span>
                                </p>
                            </div>
                        </article>
                    </div>
                </div>
           }
                
        {/* <div className='grid grid-cols-2 md:grid-cols-4 gap-5 my-5'>
            <div className={`flex text-gray-600 items-center bg-gradient-to-r from-[#84e7fdb6] to-[#2f6ebb91] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
                <div className=" text-gray-500 font-semibold text-5xl">
                <FaHotel />
                </div>
                <div className="">
                    <p className='text-sm font-semibold'>Daily Sell</p>
                    <span className='text-lg font-bold'>40 K</span>
                </div>
            </div>
            <div className={`flex text-gray-600 items-center bg-gradient-to-r from-[#baf2e9] to-[#bad7f2] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
                <div className=" text-gray-500 font-semibold text-5xl">
                <BsCardChecklist />
                </div>
                <div className="">
                    <p className='text-sm font-semibold'>Total Order</p>
                    <span className='text-lg font-bold'>200 K</span>
                </div>
            </div>
            <div className={`flex text-gray-600 items-center bg-gradient-to-r from-[#29bf12b6] to-[#aaff4fa1] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
                <div className=" text-gray-500 font-semibold text-5xl">
                <AiOutlineDollar />
                </div>
                <div className="">
                    <p className='text-sm font-semibold'>Total Profit</p>
                    <span className='text-lg font-bold'>10 K</span>
                </div>
            </div>
            <div className={`flex text-gray-600 items-center bg-gradient-to-r from-[#f1c0e8] to-[#cfbaf0] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
                <div className=" text-gray-500 font-semibold text-5xl">
                <FaUsers />
                </div>
                <div className="">
                    <p className='text-sm font-semibold'>All Customer</p>
                    <span className='text-lg font-bold'>5K</span>
                </div>
            </div>
        </div> */}
        </>
    )
}
export default TopItems;