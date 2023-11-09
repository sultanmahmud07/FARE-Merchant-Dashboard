import React from 'react'
import reportLogo from "../../assets/report/reports-greeting.png"
import { useState } from 'react';
// import ReactDatePicker from 'react-datepicker';
import { BiCalendar } from 'react-icons/bi';
import ReactDatePicker from 'react-datepicker';


const Support = () => {
  const [startDate, setStartDate] = useState(new Date());
  return (

    <div className="main">
      <div className="bg-white">
        <div className='text-gray-600 support_ticket_bg'>
          <div className="grid grid-cols-1 md:grid-cols-2 bg- p-5 shadow-md rounded-md">
            <div className="flex items-center gap-4">
              <div className="w-16">
                <img className='w-full' src={reportLogo} alt="" />
              </div>
              <div className="con">
                <h3 className='text-sm font-semibold text-blue-600'>Welcome to</h3>
                <h2 className='text-2xl font-bold text-blue-500'>Fare <span className='text-[#27BCFD]'>Support - Reports</span></h2>
              </div>
            </div>
            <div className="flex justify-end">
              <div className="kkk">
                <h3 className='text-sm font-semibold text-gray-500'>Showing Data For:</h3>
                <div className="relative w-full text-sm font-semibold mt-2">
                  <span className='absolute left-2 top-1 text-blue-700 font-bold z-10'><BiCalendar /></span>
                  <ReactDatePicker

                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white shadow-xl rounded-xl mt-4">
        <h5 className="add_h_d_heater font-bold bg-[#F9FAFD] py-3 p-5  text-lg">Support Ticket</h5>
        <div className="facilities-container  p-5 ">
          <h2 className='text-xl font-bold text-gray-300 text-center py-20'>No Ticket Available</h2>
        </div>

      </div>
    </div>
  )
}

export default Support