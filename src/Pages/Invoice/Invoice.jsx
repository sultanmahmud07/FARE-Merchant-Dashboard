import React, { useRef } from 'react'
import { BsDownload } from 'react-icons/bs';
import { AiFillPrinter } from 'react-icons/ai';
import logo from "../../assets/Logo/logo.png"
import { Link } from 'react-router-dom';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';
import { HiOutlineArrowNarrowLeft } from 'react-icons/hi';
// import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';

const Invoice = () => {
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });
  const order = [
    {
      id: 2
    },
    {
      id: 2
    },
    {
      id: 2
    },
    {
      id: 2
    },
    {
      id: 2
    },
  ]
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 bg-white text-gray-600 p-4 px-5 mb-4 rounded-md shadow-md">
        <div className="text-xl font-semibold">
          Order #AD20294
        </div>
        <div className="flex items-center justify-end gap-5">
          <div onClick={handlePrint} className="flex items-center shadow-md p-1 px-3 gap-2 rounded-md font-semibold hover:shadow-lg cursor-pointer text-sm">
            <span><BsDownload /></span>
            <h4>Download (PDF)</h4>
          </div>
          <div onClick={handlePrint} className="flex items-center shadow-md p-1 px-3 gap-2 rounded-md font-semibold hover:shadow-lg cursor-pointer text-sm">
            <span><AiFillPrinter /></span>
            <h4>Print</h4>
          </div>
        </div>
      </div>

      <div  ref={componentRef} className="incoice_container bg-white p-5 shadow-md rounded-md  text-gray-600">
        {/* company info  */}
        <div className="grid grid-cols-1 md:grid-cols-2 invoice_border pb-5">
          <div className="w-full">
            <div className="w-1/3 mt-7">
              <img className='w-full' src={logo} alt="" />
            </div>
          </div>
          <div className="flex items-end flex-col">
            <h2 className='text-3xl mb-2 font-semibold text-gray-700'>Invoice</h2>
            <h4 className='text-xl font-bold'>fare.com.bd</h4>
            <p className='text-sm text-gray-500 md:w-1/2 text-center'>4th Floor, House: 04 Road: 15, Block: D Banani, Dhaka-1213 Bangladesh</p>
          </div>
        </div>
        {/* invoice details  */}
        <div className="flex justify-between text-gray-600">
          <div className="ll">
            <p className=' font-bold text-gray-500'>Invoice to</p>
            <h4 className='text-xl font-bold my-1'>Antonio Banderas</h4>
            <p className='text-sm text-gray-500 md:w-2/3 text-start'>4th Floor, House: 04 Road: 15, Block: D Banani, Dhaka-1213 Bangladesh</p>
            <p className='text-sm text-blue-500 mt-2'>example@gmail.com</p>
            <p className='text-sm text-blue-500'>+8801889167351</p>
          </div>
          <div className="rig">
            <p className='text-sm text-gray-500 font-semibold'>Invoice No: <span className='text-gray-700'>14</span></p>
            <p className='text-sm text-gray-500 font-semibold'>Order No: <span className='text-gray-700'>AD20294</span></p>
            <p className='text-sm text-gray-500 font-semibold'>Invoice Date: <span className='text-gray-700'>14-06-2023</span></p>
            <p className='text-sm text-gray-500 font-semibold'>Payment Mathod: <span className='text-gray-700'>Bkash</span></p>
            <h3 className='bg-green-200 p-1 px-4 text-green-700 font-bold text-sm mt-2'>Amount Due: <span>19688.30 BDT</span></h3>
          </div>
        </div>
        {/* order listing container here  */}
        <div className=" w-full bg-white shadow-md  my-4">
          <div className="px-5 py-2  bg-[#EDF2F9]">
            <div className="grid grid-cols-2 md:grid-cols-4">
              <div className="ll">
                Room
              </div>
              <div className="ll">
                Room
              </div>
              <div className="text-center">
                Date
              </div>
              <div className="text-center">
                Price
              </div>
            </div>
            </div>
          <div className="flex flex-col gap-1">
            {
              order.map((order, i) => {
                return (
                  <div key={i} className="p-2 grid grid-cols-2 md:grid-cols-4 gap-3 shadow-sm">

                    <div className="flex flex-col justify-center">
                      <h3 className='text-gray-600 text-sm font-bold'>Single Room with Belconi</h3>
                      <p className='text-sm font-semibold text-gray-500'>Room No: 4</p>

                    </div>
                    <div className="flex flex-col justify-center">
                      <p className='text-sm text-gray-600 font-bold'>Total Amount: <span>459 BDT</span></p>
                      <Link to=""><p className='text-gray-600 font-semibold text-sm'>Order Id: <span className=' hover:text-blue-600 '>A232328r53</span></p></Link>

                    </div>
                    <div className="flex flex-col justify-center gap-1">
                      <p className='flex items-center gap-2 text-xs font-semibold mr-1 text-gray-600'>Check In <HiOutlineArrowNarrowRight /> <span className=' '>22-06-2023</span></p>
                      <p className='flex items-center gap-2 text-xs font-semibold mr-1 text-gray-600'>Check Out <HiOutlineArrowNarrowLeft /> <span className=' '>28-06-2023</span></p>
                    </div>
                    <div className="flex flex-col justify-center items-center">
                      <span className='text-gray-600 text-sm font-bold'>5099 BDT</span>
                      {/* <span className={`${status === "Cencle" ? " text-red-400 bg-red-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${status === "Completed" ? "text-green-500 bg-green-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""} ${status === "Pending" ? "text-orange-400 bg-orange-100 px-3 py-1 text-xs font-bold rounded-xl w-[100px] text-center" : ""}`}>{status}</span> */}
                    </div>
                  </div>
                )
              })
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Invoice 