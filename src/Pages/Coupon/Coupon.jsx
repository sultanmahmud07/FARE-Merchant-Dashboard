import React, { useState } from 'react'
import { MdAdd } from 'react-icons/md';
import { BsListCheck } from 'react-icons/bs';
import ShowDiscountList from './ShowAllCoupon/ShowAllCoupon';
import AddDiscount from './AddCoupon/AddCoupon';
import AddCoupon from './AddCoupon/AddCoupon';
import ShowAllCoupon from './ShowAllCoupon/ShowAllCoupon';

const Coupon = () => {
    const [searchTerm, setSearchTerm] = useState("")
    const [activeTab, setActiveTab] = useState(1);

    const handleTabChange = (tabNumber) => {
        setActiveTab(tabNumber);
    };

    return (
        <div className=''>
            <div className="bg-white shadow-md rounded-md  px-5 p-3 flex justify-between gap-5 items-center">
                <h2 className="text-gray-600 text-xl font-bold ">Manage Discount</h2>
                <input onChange={event => {
                    setSearchTerm(event.target.value)
                }} type="text" placeholder="search" className="input p-3 shadow input-xs  pr-16" />
                <div className="flex text-sm items-center justify-end w-[350px] text-gray-600 font-semibold">
                    <button
                        className={`px-2 ${activeTab === 1 ? 'athor_items_active bg-white' : 'bg-white'
                            }`}
                        onClick={() => handleTabChange(1)}
                    >
                        <h2 className='flex items-center justify-center gap-2 '> <span className='text-blue-400 font-bold text-xl'><BsListCheck /></span>All Coupons</h2>

                    </button>
                    <button
                        className={`px-2  ${activeTab === 2 ? 'athor_items_active bg-white' : 'bg-white'
                            }`}
                        onClick={() => handleTabChange(2)}
                    >
                        <h2 className='flex items-center justify-center gap-2'> <span className='text-blue-400 font-bold text-xl '><MdAdd /></span>Create Coupon</h2>
                    </button>
                </div>
            </div>
            <div className="">
                {activeTab === 1 && <ShowAllCoupon searchTerm={searchTerm}></ShowAllCoupon>
                }
                {activeTab === 2 && <AddCoupon></AddCoupon>
                }
            </div>
        </div>
    )
}

export default Coupon