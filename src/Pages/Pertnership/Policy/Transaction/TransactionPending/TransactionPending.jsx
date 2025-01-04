// import React from 'react'
// import CompanyTransactionCard from '../transactionCard/CompanyTranCard'

// const TransactionPending = () => {
//     const transctionData = [
//         {
//           user_name: "Jack Dawson",
//           user_email: "jack@gmail.com",
//           user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
//           user_id: "25014287",
//           date: "01 March 2023",
//           time: "At 7:21 PM",
//           invoice_id: "OP01214784",
//           amount: 250,
//           mathod: "Bkash",
//           status: "Recevie",
//           details: "Details"
    
//         },
//         {
//           user_name: "Jack Dawson",
//           user_email: "jack@gmail.com",
//           user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
//           user_id: "25014287",
//           date: "01 March 2023",
//           time: "At 7:21 PM",
//           invoice_id: "OP01214784",
//           amount: 250,
//           mathod: "Bkash",
//           status: "Payment",
//           details: "Details"
    
//         },
//         {
//           user_name: "Jack Dawson",
//           user_email: "jack@gmail.com",
//           user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
//           user_id: "25014287",
//           date: "01 March 2023",
//           time: "At 7:21 PM",
//           invoice_id: "OP01214784",
//           amount: 250,
//           mathod: "Bkash",
//           status: "Recevie",
//           details: "Details"
    
//         },
//         {
//           user_name: "Jack Dawson",
//           user_email: "jack@gmail.com",
//           user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
//           user_id: "25014287",
//           date: "01 March 2023",
//           time: "At 7:21 PM",
//           invoice_id: "OP01214784",
//           amount: 250,
//           mathod: "Bkash",
//           status: "Payment",
//           details: "Payment"
    
//         },
//         {
//           user_name: "Jack Dawson",
//           user_email: "jack@gmail.com",
//           user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
//           user_id: "25014287",
//           date: "01 March 2023",
//           time: "At 7:21 PM",
//           invoice_id: "OP01214784",
//           amount: 250,
//           mathod: "Bkash",
//           status: "Recevie",
//           details: "Details"
    
//         },
//         {
//           user_name: "Jack Dawson",
//           user_email: "jack@gmail.com",
//           user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
//           user_id: "25014287",
//           date: "01 March 2023",
//           time: "At 7:21 PM",
//           invoice_id: "OP01214784",
//           amount: 250,
//           mathod: "Bkash",
//           status: "Recevie",
//           details: "Payment"
    
//         },
//         {
//           user_name: "Jack Dawson",
//           user_email: "jack@gmail.com",
//           user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
//           user_id: "25014287",
//           date: "01 March 2023",
//           time: "At 7:21 PM",
//           invoice_id: "OP01214784",
//           amount: 250,
//           mathod: "Bkash",
//           status: "Recevie",
//           details: "Details"
    
//         },
//         {
//           user_name: "Jack Dawson",
//           user_email: "jack@gmail.com",
//           user_photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
//           user_id: "25014287",
//           date: "01 March 2023",
//           time: "At 7:21 PM",
//           invoice_id: "OP01214784",
//           amount: 250,
//           mathod: "Bkash",
//           status: "Payment",
//           details: "Payment"
    
//         },
//       ]
//     return (
//         <div>
//             <div className="grid grid-cols-7 gap-1 bg-[#F9FAFD] px-5 py-2">
//                 <div className="item">User</div>
//                 <div className="item">Method</div>
//                 <div className="item">Account</div>
//                 <div className="item">Ammount</div>
//                 <div className="item">Transaction Id</div>
//                 <div className="item">Date</div>
//                 <div className="item">Note</div>
//             </div>
//             <div className="flex flex-col gap-2">
//                 {
//                     transctionData.map((data, i) => <CompanyTransactionCard key={i} data={data}></CompanyTransactionCard>)
//                 }
//             </div>
//         </div>
//     )
// }

// export default TransactionPending