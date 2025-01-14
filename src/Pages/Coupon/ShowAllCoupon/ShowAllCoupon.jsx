import React, { useState } from 'react'
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import Loader from '../../Shared/Loader/Loader';
import BASEURL from '../../../../Constants';
import CouponCard from '../CouponCard/CouponCard';


const ShowAllCoupon = ({searchTerm}) => {
    const [noData, setNoData] = useState("")
    const hotelId = localStorage.getItem("hotelId")
     // <<<<<<<<< All Hotel Data Recived >>>>>>>>>>
  const { data: coupons = [],  isLoading, refetch } = useQuery({
    queryKey: ['coupons'],
    queryFn: async () => {
      const response = await axios.get(`${BASEURL}/partner/coupons/${hotelId}`,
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

  if (isLoading) {
    return <Loader></Loader>
  }
//   console.log(coupons)
    return (
        <div className=''>
            <div className="grid grid-cols-2 lg:grid-cols-5 w-full bg-[#EDF2F9] px-5 shadow-md py-2 mt-2">
                <div className="flex gap-4 items-center">
                    {/* <h2 className='text-gray-600 text-sm font-bold'>SL NO:</h2> */}
                    <h2 className='text-gray-600 text-sm font-bold'>Limit</h2>
                </div>
                <div className="">
                    <h2 className='text-gray-600  text-sm font-bold'>Name</h2>
                </div>

                <div className="">
                    <h2 className='text-gray-600 text-center text-sm font-bold'>Amount</h2>
                </div>
                <div className="">
                    <h2 className='text-gray-600 text-sm text-center font-bold'>Code</h2>
                </div>

                <div className="">
                    <h2 className='text-gray-600 text-center text-sm font-bold'>Status</h2>
                </div>
                {/* <div className="">
            <h2 className='text-gray-600 text-sm font-bold'>Status</h2>
        </div> */}
            </div>
            <div className=' flex flex-col gap-2 mt-2'>
                {coupons?.data?.filter((menu => {
                    console.log(menu)
                    if (searchTerm == "") {
                        return menu
                    } else if (menu.title.toLowerCase().includes(searchTerm.toLowerCase()) || menu?.user_id?.name.toLowerCase().includes(searchTerm.toLowerCase()) ) {
                        return menu
                    }
                })).map((data, i) => <CouponCard
                    key={i}
                    index={i}
                    refetch={refetch} 
                    data={data} >
                </CouponCard>)
                }
            </div>
        </div>
    )
}

export default ShowAllCoupon