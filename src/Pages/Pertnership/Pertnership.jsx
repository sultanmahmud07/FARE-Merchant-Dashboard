import React from 'react'
import { BsFillBuildingsFill } from 'react-icons/bs';
import { HiCurrencyDollar } from 'react-icons/hi';
import { AiOutlineDollar } from 'react-icons/ai';
import { MdAdminPanelSettings } from 'react-icons/md';
import { FaUsers } from 'react-icons/fa';
import CompanyTransaction from './Policy/Transaction/CompanyTransaction';

const Pertnership = () => {
  return (
    <div>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-5 my-5'>
        {/* card - 1 */}
        <div className={`flex text-gray-600 items-center bg-gradient-to-r from-[#84e7fdb6] to-[#2f6ebb91] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
          <div className=" text-gray-500 font-semibold text-5xl">
            <HiCurrencyDollar />
          </div>
          <div className="">
            <p className='text-sm font-semibold'>Total Profits</p>
            <span className='text-lg font-bold flex items-end gap-2'>400600 <span className='text-xs pb-1'>BDT</span></span>
          </div>
        </div>
        {/* card - 1 */}
        <div className={`flex text-gray-600 items-center bg-gradient-to-r from-[#baf2e9] to-[#bad7f2] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
          <div className=" text-gray-500 font-semibold text-5xl">
            <BsFillBuildingsFill />
          </div>
          <div className="">
            <p className='text-sm font-semibold'>Hotel</p>
            <span className='text-lg font-bold flex items-end gap-2'>56720 <span className='text-xs pb-1'>BDT</span></span>
          </div>
        </div>
        {/* card - 1 */}
        <div className={`flex text-gray-600 items-center bg-gradient-to-r from-[#29bf12b6] to-[#aaff4fa1] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
          <div className=" text-gray-500 font-semibold text-5xl">
            <MdAdminPanelSettings />
          </div>
          <div className="">
            <p className='text-sm font-semibold'>Admin</p>
            <span className='text-lg font-bold flex items-end gap-2'>2230 <span className='text-xs pb-1'>BDT</span></span>
          </div>
        </div>
        {/* card - 1 */}
        <div className={`flex text-gray-600 items-center bg-gradient-to-r from-[#f1c0e8] to-[#cfbaf0] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
          <div className=" text-gray-500 font-semibold text-5xl">
            <FaUsers />
          </div>
          <div className="">
            <p className='text-sm font-semibold'>Commission 9%</p>
            <span className='text-lg font-bold flex items-end gap-2'>5400 <span className='text-xs pb-1'>BDT</span></span>
          </div>
        </div>
      </div>
      <div className="fass">
        <CompanyTransaction></CompanyTransaction>
      </div>
    </div>
  )
}

export default Pertnership