import React, { useState } from 'react';



const CompanyTransaction = () => {
  const [activeTab, setActiveTab] = useState(1);

  const handleTabChange = (tabNumber) => {
    setActiveTab(tabNumber);
  };
  // const CompanyTransctionData = [
  //   {
  //     user_name: "Jack Dawson",
  //     user_email: "jack@gmail.com",
  //     user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
  //     user_id: "25014287",
  //     date: "01 March 2023",
  //     time: "At 7:21 PM",
  //     invoice_id: "OP01214784",
  //     amount: 250,
  //     mathod: "Bkash",
  //     status: "Recevie",
  //     details: "Details"

  //   },
  //   {
  //     user_name: "Jack Dawson",
  //     user_email: "jack@gmail.com",
  //     user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
  //     user_id: "25014287",
  //     date: "01 March 2023",
  //     time: "At 7:21 PM",
  //     invoice_id: "OP01214784",
  //     amount: 250,
  //     mathod: "Bkash",
  //     status: "Payment",
  //     details: "Details"

  //   },
  //   {
  //     user_name: "Jack Dawson",
  //     user_email: "jack@gmail.com",
  //     user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
  //     user_id: "25014287",
  //     date: "01 March 2023",
  //     time: "At 7:21 PM",
  //     invoice_id: "OP01214784",
  //     amount: 250,
  //     mathod: "Bkash",
  //     status: "Recevie",
  //     details: "Details"

  //   },
  //   {
  //     user_name: "Jack Dawson",
  //     user_email: "jack@gmail.com",
  //     user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
  //     user_id: "25014287",
  //     date: "01 March 2023",
  //     time: "At 7:21 PM",
  //     invoice_id: "OP01214784",
  //     amount: 250,
  //     mathod: "Bkash",
  //     status: "Payment",
  //     details: "Payment"

  //   },
  //   {
  //     user_name: "Jack Dawson",
  //     user_email: "jack@gmail.com",
  //     user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
  //     user_id: "25014287",
  //     date: "01 March 2023",
  //     time: "At 7:21 PM",
  //     invoice_id: "OP01214784",
  //     amount: 250,
  //     mathod: "Bkash",
  //     status: "Recevie",
  //     details: "Details"

  //   },
  //   {
  //     user_name: "Jack Dawson",
  //     user_email: "jack@gmail.com",
  //     user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
  //     user_id: "25014287",
  //     date: "01 March 2023",
  //     time: "At 7:21 PM",
  //     invoice_id: "OP01214784",
  //     amount: 250,
  //     mathod: "Bkash",
  //     status: "Recevie",
  //     details: "Payment"

  //   },
  //   {
  //     user_name: "Jack Dawson",
  //     user_email: "jack@gmail.com",
  //     user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
  //     user_id: "25014287",
  //     date: "01 March 2023",
  //     time: "At 7:21 PM",
  //     invoice_id: "OP01214784",
  //     amount: 250,
  //     mathod: "Bkash",
  //     status: "Recevie",
  //     details: "Details"

  //   },
  //   {
  //     user_name: "Jack Dawson",
  //     user_email: "jack@gmail.com",
  //     user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
  //     user_id: "25014287",
  //     date: "01 March 2023",
  //     time: "At 7:21 PM",
  //     invoice_id: "OP01214784",
  //     amount: 250,
  //     mathod: "Bkash",
  //     status: "Payment",
  //     details: "Payment"

  //   },
  // ]




  return (
    <div className='pt-5'>
      <h1 className='text-gray-500 font-bold text-xl'>Transaction</h1>
      <div className=" mt-2">
        <div className="w-full">
          <div className="flex bg-gray-200">
            <button
              className={`w-1/3 text-gray-600 font-semibold py-2 ${activeTab === 1 ? 'bg-blue-300 text-white' : 'bg-gray-200'
                }`}
              onClick={() => handleTabChange(1)}
            >
              Pending
            </button>
            <button
              className={`w-1/3 text-gray-600 font-semibold py-2 ${activeTab === 2 ? 'bg-blue-300 text-white' : 'bg-gray-200'
                }`}
              onClick={() => handleTabChange(2)}
            >
              Complete
            </button>
            <button
              className={`w-1/3 text-gray-600 font-semibold py-2 ${activeTab === 3 ? 'bg-blue-300 text-white' : 'bg-gray-200'
                }`}
              onClick={() => handleTabChange(3)}
            >
              All History
            </button>
          </div>
          <div className=" p-5">
            {activeTab === 1 &&
              <div>
                {/* <TransactionPending></TransactionPending> */}
                <h2 className='text-center font-bold text-gray-400 text-2xl pt-32'>Not available!</h2>
              </div>
            }
            {activeTab === 2 &&
              <div>
                <h2 className='text-center font-bold text-gray-400 text-2xl pt-32'>Not available!</h2>
              </div>
            }
            {activeTab === 3 &&
              <div>
                 <h2 className='text-center font-bold text-gray-400 text-2xl pt-32'>Not available!</h2>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompanyTransaction