import React from 'react'
import policyImg from "../../../assets/Pertnership-image/policy-bg.png"
import FAQComponent from './PolicyBox/POlicyBox'

const Policy = () => {
  return (
    <div className='mt-1 bg-white'>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-gray-600 bg-white">
            <div className="left-img w-full">
                <img className='w-full' src={policyImg} alt="" />
            </div>
            <div className="right-content">
                <h1 className='text-4xl font-bold my-3'>Our Website Policy</h1>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur aspernatur quod dolorem, repellendus architecto ex placeat iste sint fugit eligendi ea suscipit amet et quae molestias, doloremque itaque voluptatum in?</p>
                <p className='text-md font-semibold my-2'>Download our website policy</p>
                <button className='btn btn-outline btn-sm'>Download</button>
            </div>
        </div>
        {/* Company all policy here  */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-white p-5 rounded-md shadow-md my-6">
          <FAQComponent></FAQComponent>
          <div className="left-img w-full">
                <img className='w-full md:p-12' src="https://cdn.iconscout.com/icon/free/png-256/free-policies-1817263-1538135.png" alt="" />
            </div>
        </div>
    </div>
  )
}

export default Policy