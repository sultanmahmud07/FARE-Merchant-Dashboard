import { FaHotel } from 'react-icons/fa';
import { AiOutlineDollar } from 'react-icons/ai';
import { BsCardChecklist } from 'react-icons/bs';
import { FaUsers } from 'react-icons/fa';
const TopItems = () => {
    const items = [
        {
            id: 1,
            title: 'Daily Sell',
            icon: <FaHotel />,
            color_1: "#ade8f4",
            color_2: "#ade8f4",
        },
        {
            id: 2,
            title: 'Daily Profit',
            icon: <AiOutlineDollar />,
            color: "#4ADF97"
        },
        {
            id: 3,
            title: 'Total Order',
            icon: <BsCardChecklist />,
            color_1: "#ade8f4",
            color_2: "#ade8f4",
        },
        {
            id: 4,
            title: 'All Customer',
            icon: <FaUsers />,
            color_1: "#ade8f4",
            color_2: "#ade8f4",
        },
    ]
    // console.log(items.color)
    return (
        // <div className='grid grid-cols-2 md:grid-cols-4 gap-5 my-5'>
        //     {
        //         items.map(item => {
        //             return (
        //                 <div key={item.id} className={`flex text-gray-600 items-center bg-gradient-to-r from-[#84e7fdc5] to-[#2f6ebb91] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
        //                     <div className=" text-gray-500 font-semibold text-5xl">
        //                         {item.icon}
        //                     </div>
        //                     <div className="">
        //                         <p className='text-sm font-semibold'>{item.title}</p>
        //                         <span className='text-lg font-bold'>200 K</span>
        //                     </div>
        //                 </div>
        //             )
        //         })
        //     }
        // </div>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-5 my-5'>
            {/* card - 1 */}
            <div className={`flex text-gray-600 items-center bg-gradient-to-r from-[#84e7fdb6] to-[#2f6ebb91] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
                <div className=" text-gray-500 font-semibold text-5xl">
                <FaHotel />
                </div>
                <div className="">
                    <p className='text-sm font-semibold'>Daily Sell</p>
                    <span className='text-lg font-bold'>40 K</span>
                </div>
            </div>
            {/* card - 1 */}
            <div className={`flex text-gray-600 items-center bg-gradient-to-r from-[#baf2e9] to-[#bad7f2] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
                <div className=" text-gray-500 font-semibold text-5xl">
                <BsCardChecklist />
                </div>
                <div className="">
                    <p className='text-sm font-semibold'>Total Order</p>
                    <span className='text-lg font-bold'>200 K</span>
                </div>
            </div>
            {/* card - 1 */}
            <div className={`flex text-gray-600 items-center bg-gradient-to-r from-[#29bf12b6] to-[#aaff4fa1] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
                <div className=" text-gray-500 font-semibold text-5xl">
                <AiOutlineDollar />
                </div>
                <div className="">
                    <p className='text-sm font-semibold'>Total Profit</p>
                    <span className='text-lg font-bold'>10 K</span>
                </div>
            </div>
            {/* card - 1 */}
            <div className={`flex text-gray-600 items-center bg-gradient-to-r from-[#f1c0e8] to-[#cfbaf0] hover:bg-gradient-to-r shadow gap-5 rounded-md p-4 `}>
                <div className=" text-gray-500 font-semibold text-5xl">
                <FaUsers />
                </div>
                <div className="">
                    <p className='text-sm font-semibold'>All Customer</p>
                    <span className='text-lg font-bold'>5K</span>
                </div>
            </div>
        </div>
    )
}
export default TopItems;