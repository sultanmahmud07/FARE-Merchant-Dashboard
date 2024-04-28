import React from 'react'
import axios from 'axios';
import { toast } from 'react-hot-toast';

import { FaHotel } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';
import TransactionCard from './TransactionCard/TransactionCard'
import BASEURL from '../../../Constants';
import Loader from '../Shared/Loader/Loader';

const Transaction = () => {
  const hotelId = localStorage.getItem("hotel_g_id")

    //==========================================================================
    //       <<<<  All Transaction Data Recived function here  >>>>
    //==========================================================================
    const { data: transactions = [], isLoading } = useQuery({
      queryKey: ['transactions'],
      queryFn: async () => {
          const response = await axios.get(`${BASEURL}/partner/transactions/${hotelId}`,
              {
                  headers: {
                      Accept: 'application/json',
                      'Content-Type': 'application/json',
                      Authorization:  localStorage.getItem("token")
                  }
              }
          )

          return response.data;
      }
  })
  // console.log(transactions?.data)
  if (isLoading) {
    return <Loader></Loader>
}
  return (
    <div className="">
      <div className="grid grid-cols-2 lg:grid-cols-6 w-full bg-[#EDF2F9] px-5 shadow-md py-2 ">
        <div className="">
          <h2 className='text-gray-600 text-sm font-bold'>Name/Company</h2>
        </div>
        <div className="">
          <h2 className='text-gray-600 text-sm font-bold text-center'>Date/Time</h2>
        </div>
        {/* <div className="">
          <h2 className='text-gray-600 text-sm font-bold'>Order Id</h2>
        </div> */}
        <div className="">
          <h2 className='text-gray-600 text-sm font-bold'>Amount</h2>
        </div>
        <div className="">
          <h2 className='text-gray-600 text-sm font-bold'>Method</h2>
        </div>
        <div className="">
          <h2 className='text-gray-600 text-sm font-bold'>Transaction Id</h2>
        </div>
        <div className="">
          <h2 className='text-gray-600 text-sm font-bold'>Note</h2>
        </div>
      </div>
      {
        transactions?.data?.length > 0 
        ?
        <div className=' flex flex-col gap-2  mt-2'>
        {
          transactions?.data?.map((data, i) => <TransactionCard
            key={i}
            data={data} >
          </TransactionCard>)
        }
      </div>
      :
      <p className='font-bold text-xl text-center py-12 text-gray-400'>No transactions available!</p>
      }
    </div>
  )
}

export default Transaction