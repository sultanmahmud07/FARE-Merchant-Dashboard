import React, { useRef } from 'react'
import { BsDownload } from 'react-icons/bs';
import { AiFillPrinter } from 'react-icons/ai';
import logo from "../../assets/Logo/logo.png"
import { useReactToPrint } from 'react-to-print';
import InvoiceCard from './InvoiceCard/InvoiceCard';
import Loader from '../Shared/Loader/Loader';
import BASEURL from '../../../Constants';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';

const Invoice = () => {
  const { transactionId } = useParams()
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
      //==========================================================================
    //       <<<<  All Transaction Data Recived function here  >>>>
    //==========================================================================
    const { data: transaction = [], isLoading } = useQuery({
      queryKey: ['transaction'],
      queryFn: async () => {
          const response = await axios.get(`${BASEURL}/partner/partner-transaction/${transactionId}`,
              {
                  headers: {
                      Accept: 'application/json',
                      'Content-Type': 'application/json',
                      Authorization: "Bearer " + localStorage.getItem("token")
                  }
              }
          )

          return response.data;
      }
  })
  if (isLoading) {
    return <Loader></Loader>
  }
  console.log(transaction?.data[0])
  const {account, amount, id, method, transaction_id, email, created_at, status, time, booking_id, user, } = transaction?.data[0]
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 bg-white text-gray-600 p-4 px-5 mb-4 rounded-md shadow-md">
        <div className="text-xl font-semibold">
          Order #{transaction_id}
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

      <div  ref={componentRef} className="incoice_container bg-white   shadow-md rounded-md  text-gray-600">
        <div className=' pt-5 pl-5 pr-5'>
          {/* company info  */}
          <div className="grid grid-cols-1 md:grid-cols-2 invoice_border mb-5 pb-5">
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
              <h4 className='text-xl font-bold my-1'>{user}</h4>
              <p className='text-sm text-gray-500 md:w-2/3 text-start'>4th Floor, House: 04 Road: 15, Block: D Banani, Dhaka-1213 Bangladesh</p>
              <p className='text-sm text-blue-500 mt-2'>{email}</p>
              <p className='text-sm text-blue-500'>+88{account}</p>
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
          <div className=" w-full bg-white shadow-md  mt-7 pb-5">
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
            <div className="flex flex-col gap-1 mb-3">
              {
                order.map((order, i) => <InvoiceCard
                  key={i}
                  order={order}
                ></InvoiceCard>)
              }
            </div>
            <div className="caculation w-full flex flex-col items-end justify-end mb-8 mt-5">

              <div className="flex w-60 justify-end  text-gray-800 font-semibold text-sm py-1 mr-5">
                <span className='w-1/2 text-end'>Subtotal:</span>
                <span className='w-1/2 text-end text-gray-700 pr-5'>18,230.00 BDT</span>
              </div>
              <div className="flex w-60 justify-end border-b-2 text-gray-800 font-semibold text-sm py-1 mr-5">
                <span className='w-1/2 text-end'>Tax 8%:</span>
                <span className='w-1/2 text-end text-gray-700 pr-5'>1458.40 BDT</span>
              </div>
              <div className="flex w-60 justify-end border-b-2 text-gray-800 font-semibold text-sm py-1 mr-5">
                <span className='w-1/2 text-end'>Total: </span>
                <span className='w-1/2 text-end text-gray-700 pr-5'>19688.40 BDT</span>
              </div>
              <div className="flex w-60 justify-end  text-gray-800 font-semibold text-sm py-1 mr-5">
                <span className='w-1/2 text-end text-bold text-gray-900'>Amount Due:</span>
                <span className='w-1/2 text-end text-gray-700 pr-5'>19688.40 BDT</span>
              </div>

            </div>
          </div>
        </div>
        <div className="bg-[#F9FAFD] px-5 ">
          <p className='text-xs font-semibold py-4'><span className='font-bold'>Notes:</span> We really appreciate your business and if there’s anything else we can do, please let us know!</p>
        </div>
      </div>
    </div>
  )
}

export default Invoice 