import { FaInfoCircle } from 'react-icons/fa';
import { BsHouseHeartFill } from 'react-icons/bs';
import { MdSmokeFree } from 'react-icons/md';
import { FaUserFriends } from 'react-icons/fa';
import { GiForkKnifeSpoon } from 'react-icons/gi';
import { FcCheckmark } from 'react-icons/fc';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';

const MyHotelCard = () => {
    const facilities = [
        {
            id: 1,
            name: 'Bedroom',
            items: ["In-Room Safe", "Air Conditioning", "Blankets", "Fan"]
        },
        {
            id: 2,
            name: 'Media & Technology',
            items: ["Wi-Fi", "Cable TV", "Internet", "TV"]
        },
        {
            id: 3,
            name: 'Others',
            items: ["Wheelchair Friendly", "Housekeeping", "Disability-friendly Bathroom", "Room Service"]

        },
        {
            id: 4,
            name: 'Bathroom',
            items: ["Toiletries", "Bathroom", "Towels"]
        },
        {
            id: 5,
            name: 'Food & Drink',
            items: ["Free Bottled Water"]
        },
    ]
    return (
        <div className="mb-5 border bg-white shadow-lg p-3 ">
            <div className="grid grid-cols-5 gap-2  ">
                <PhotoProvider>
                    <div className=" flex flex-col col-span-2 gap-6">
                        <div className="w-full">
                            <PhotoView src='https://www.imgacademy.com/sites/default/files/legacy-hotel-rendering-lounge.jpg'>
                                <img className="w-full" src="https://www.imgacademy.com/sites/default/files/legacy-hotel-rendering-lounge.jpg" alt="" />
                            </PhotoView>
                        </div>
                        <div className="grid grid-cols-3 gap-3 w-full">
                            <PhotoView src='https://media-cdn.tripadvisor.com/media/photo-s/01/75/f4/3e/deluxe-harbour-view-room.jpg'>
                                <img className="w-full" src="https://media-cdn.tripadvisor.com/media/photo-s/01/75/f4/3e/deluxe-harbour-view-room.jpg" alt="" />
                            </PhotoView>
                            <PhotoView src='https://damhyul3s75yv.cloudfront.net/photos/4795/original_Four_Seasons_Hong_Kong_Hotel_Review-Deluxe_Harbour_View_Sitting_Area_and_Bed.jpg'>
                                <img className="w-full" src="https://damhyul3s75yv.cloudfront.net/photos/4795/original_Four_Seasons_Hong_Kong_Hotel_Review-Deluxe_Harbour_View_Sitting_Area_and_Bed.jpg" alt="" />
                            </PhotoView>
                            <PhotoView src='https://media-cdn.holidaycheck.com/w_640,h_480,c_fit,q_auto,f_auto/ugc/images/5afdd533-fd19-3017-966a-232153bddb6c'>
                                <img className="w-full" src="https://media-cdn.holidaycheck.com/w_640,h_480,c_fit,q_auto,f_auto/ugc/images/5afdd533-fd19-3017-966a-232153bddb6c" alt="" />
                            </PhotoView>

                        </div>
                    </div>
                </PhotoProvider>
                <div className="flex justify-between col-span-3">
                    <div className="">
                        <h2 className="text-xl font-bold text-black">Deluxe Couple AC</h2>
                        <h3 className="text-green-400 font-bold flex items-center gap-2 py-2">Refundable <span className='cursor-pointer'><FaInfoCircle></FaInfoCircle></span> </h3>
                        <div className="flex flex-col gap-3">
                            <p className="flex items-center gap-2 text-sm">
                                <BsHouseHeartFill></BsHouseHeartFill>
                                <span> Maximum Room Capacity: 4</span>
                            </p>
                            <p className="flex items-center gap-2 text-sm">
                                <MdSmokeFree></MdSmokeFree>
                                <span>Non-Smoking Room</span>
                            </p>
                            <p className="flex items-center gap-2 text-sm">
                                <FaUserFriends></FaUserFriends>
                                <span>2 Adults, 2 Children</span>
                            </p>
                            <p className="flex items-center gap-2 text-sm">
                                <GiForkKnifeSpoon></GiForkKnifeSpoon>
                                <span>Breakfast Included</span>
                            </p>
                            <span className='text-sm'>Bed & Breakfast-Refundable</span>
                            <li className='text-sm'>Free cancellation before 00:01 on Sat, 20 May 2023</li>
                        </div>
                        <h4 className='text-red-400 font-bold my-4'>Hurry Up! Only 4 Rooms Left</h4>

                    </div>
                    <div className="flex flex-col items-end justify-start">
                        <div className="flex justify-end items-center pb-3 w-full">
                            <button className="btn btn-outline btn-error btn-sm my-2 ">Remove</button>
                            <button className="btn btn-outline btn-success btn-sm my-2 ml-4">Edit</button>
                        </div>
                        <span className="bg-orange-500 text-xs p-1 px-2 text-white  rounded-2xl ">45% OFF</span>
                        <span className='text-green-500'>*Add. discount on payment.</span>
                        <span className="block text-gray-500 text-sm mt-4">Starts From</span>
                        <p className="font-bold text-red-500 line-through decoration-2">BDT 3,163</p>
                        <p className="font-bold">BDT 1,740</p>
                        <span className="block text-gray-500 text-sm mt-4">+BDT 460 Tex & Fees</span>
                        <span className="block text-gray-500 text-sm mt-4">for 1 night</span>


                    </div>
                </div>
            </div>
            <div className=" mt-3 single_card_border">
                <h3 className='text-black font-semibold py-3'>Facilities</h3>
                {/* facilities container  */}
                <div className="grid grid-cols-2 gap-y-4">
                    {
                        facilities.map(facilitie => {
                            return (
                                <div className="" key={facilitie.id}>
                                    <h5 className='font-bold text-sm'>{facilitie.name}</h5>
                                    <div className="grid grid-cols-2">
                                        {
                                            facilitie.items.map((item, i) => <p className='flex items-center gap-2' key={i}><FcCheckmark /> <span>{item}</span></p>)
                                        }

                                    </div>
                                </div>
                            )
                        })
                    }
                    <div className="">

                    </div>
                </div>
            </div>
        </div>
    )
}
export default MyHotelCard;