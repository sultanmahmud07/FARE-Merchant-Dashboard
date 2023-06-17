import RoomFacilites from "./RoomFacilites";
import ImageSelectBox from "./ImageSelectBox";
import { useState } from "react";
import Swal from 'sweetalert2'
import FasilitesTestingComponent from "./FacilitesTesting/FasiltesTestingComponent";

const AddCategory = ({facilitiesData}) => {
    const [titleHiden, setTitleHiden] = useState(true);
    const [selectedImages, setSelectedImages] = useState([]);
    const [selectedFacilities, setSelectedFacilities] = useState([]);

    const handleTitleHidden = () => {
        setTitleHiden(!titleHiden)
    }

    const handleAddToNewRoom = (event) => {
        event.preventDefault()
        const form = event.target;
        const title = form.title.value;
        const orderBy = form.title_serial.value;
        const category = form.category.value;
        const size = form.size.value;
        const foods = form.foods.value;
        const smokPolicy = form.smok_policy.value;
        const language = form.language.value;
        const aduls = form.aduls.value;
        const children = form.children.value;

        const roomData = {
            title,
            showTitle: titleHiden,
            orderBy,
            category,
            size,
            foods,
            smokPolicy,
            language,
            aduls,
            children,
            facilites: selectedFacilities,
            room_img: selectedImages,
        }
        console.log(roomData)
        Swal.fire(
            'Good job!',
            'You room added Success!',
            'success'
          ) 
    }
    


    return (
        <div className="mb-16 p-5">
            <form onSubmit={handleAddToNewRoom}>
                <div className=" w-full bg-white shadow-md  rounded-xl my-4">
                    <h3 className="px-5 py-2 add_h_d_heater bg-[#EDF2F9]"><span className="text-xs text-gray-700 font-semibold">This is the name guests will see on the Fare.com website</span></h3>
                    <div className="grid grid-cols-2 px-5 pb-7">
                        <div className="">
                            <label className="label font-bold justify-start items-center gap-6">
                                <span className="label-text">Hotel Title</span>
                                <div className="form-control h-5">
                                    <label className="label cursor-pointer gap-2 h-5">
                                        <span   onClick={handleTitleHidden}  className="text-xs font-normal text-gray-400">Hiden title for your room</span>
                                        <input type="checkbox"  className="checkbox  checkbox-xs" />
                                    </label>
                                </div>
                            </label>
                            <input name="title" type="text" placeholder="Enter room title name" className="input input-sm   input-bordered w-full  " />
                        </div>
                        <div className="">
                            <label className="label font-bold justify-start items-center gap-6">
                                <span className="label-text">Order By</span>
                            </label>
                            <input name="title_serial" type="text" placeholder="Enter room title name" className="input input-sm   input-bordered w-full  " />
                        </div>
                    </div>
                </div>
                {/* Room DEtails container box  */}
                <div className="input-container grid grid-cols-1 lg:grid-cols-2 gap-5 ">
                    <div className="bg-white rounded-xl shadow-xl relative">
                        <h5 className="add_h_d_heater font-bold py-3 p-5 bg-[#EDF2F9] text-xl">Room Details</h5>
                        <div className="input_container p-5">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 ">
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Room Category</span>
                                    </label>
                                    <input name="category" type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Room size (Optional)</span>
                                    </label>
                                    <input name="size" type="text" placeholder="Square feet" className="input input-sm   input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text"> Foods</span>
                                    </label>
                                    <select name="foods" className="select font-normal w-full select-sm input-bordered max-w-xs">
                                        <option>Breakfast Included</option>
                                        <option>Dinner Included</option>

                                    </select>
                                </div>
                                <div className="form-control  w-full">
                                    <label className="label">
                                        <span className="label-text">Smoking policy</span>
                                    </label>
                                    <select  name="smok_policy" className="select font-normal w-full select-sm input-bordered max-w-xs">
                                        <option>Non-Smoking Room</option>
                                        <option>Allow-Smoking Room</option>

                                    </select>
                                </div>
                                <div className="form-control  w-full">
                                    <label className="label">
                                        <span className="label-text">Languages Spken</span>

                                    </label>
                                    <select name="language" className="select font-normal w-full select-sm input-bordered max-w-xs">
                                        <option>Bangla</option>
                                        <option>English</option>
                                        <option>Urdu</option>
                                        <option>Any language</option>

                                    </select>
                                    <span className="label-text text-xs font-normal text-gray-500">(What languages do you or your staff speak?)</span>
                                </div>
                                <div className="form-control  w-full">
                                    <label className="label">
                                        <span className="label-text">Parking</span>
                                    </label>
                                    <select className="select font-normal w-full select-sm input-bordered max-w-xs">
                                        <option>Yes</option>
                                        <option>No</option>

                                    </select>
                                    <span className="label-text text-xs font-normal text-gray-500">(Is parking available to guests?)</span>
                                </div>
                                <div className="form-control  w-full">
                                    <label className="label">
                                        <span className="label-text">Extra bed</span>
                                    </label>
                                    <select className="select font-normal w-full select-sm input-bordered max-w-xs">
                                        <option>Yes</option>
                                        <option>No</option>

                                    </select>
                                    <span className="label-text text-xs font-normal text-gray-500">(Can you provide extras beds?)</span>
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Available Room</span>
                                    </label>
                                    <input name="aduls" type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Aduls</span>
                                    </label>
                                    <input name="aduls" type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Children</span>
                                    </label>
                                    <input name="children" type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Base price per night</span>
                                    </label>
                                    <input name="price" type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Offer Price</span>
                                    </label>
                                    <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                            </div>
                            {/* upload image input fild */}
                            <ImageSelectBox
                            selectedImages={selectedImages}
                            setSelectedImages={setSelectedImages}
                            ></ImageSelectBox>
                        </div>
                        <div className="  w-full flex justify-center items-center left-0">
                            <input className="w-11/12  create_room_btn font-bold " type="submit" value="Create a room"></input>
                        </div>
                    </div>
                    <RoomFacilites facilitiesData={facilitiesData}></RoomFacilites>
                    {/* <FasilitesTestingComponent
                    selectedFacilities={selectedFacilities}
                    setSelectedFacilities={setSelectedFacilities}

                    ></FasilitesTestingComponent> */}
                </div>
            </form>
        </div>
    )
}
export default AddCategory;