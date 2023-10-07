import React from 'react'
import { Link } from 'react-router-dom';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';
import { HiOutlineArrowNarrowLeft } from 'react-icons/hi';

const SingleBookingCard = ({index}) => {
    return (
        <div className="room-card  bg-white shadow-md rounded-lg">
            <div className="px-5 py-2 rounded-t-lg bg-[#EDF2F9]">
                Room no - {index + 1}
            </div>
            <div className="p-2 grid grid-cols-6 gap-3 shadow-sm">
                <div className="col-span-2 flex flex-col justify-center">
                 <img className='w-full ' src="https://st.hzcdn.com/simgs/pictures/living-rooms/hawthorn-east-daniela-fulford-photography-img~09c10b8b0fe05ca6_14-3329-1-9fdc4c6.jpg" alt="" />
                </div>
                <div className="col-span-4 ">
                  <div className="room-info">
                  <h3 className='text-gray-600  font-semibold'>Single Room with Belconi</h3>
                    <p className='text-sm font-semibold text-gray-500'>Room No: 4</p>
                  </div>
                  <div className="info">

                  </div>
                </div>
            </div>
        </div>
    )
}

export default SingleBookingCard