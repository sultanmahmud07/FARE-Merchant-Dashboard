import RoomFacilites from "./RoomFacilites";
import ImageSelectBox from "./ImageSelectBox";
import { useState } from "react";
import Swal from 'sweetalert2'
import axios from 'axios';
import FasilitesTestingComponent from "./FacilitesTesting/FasiltesTestingComponent";
import BASEURL from "../../../Constants";
import { toast } from "react-hot-toast";

const AddCategory = ({ facilitiesData, sendCategory }) => {
    const [selectedFacilities, setSelectedFacilities] = useState([]);
    const [titleHiden, setTitleHiden] = useState(1);
    const [selectedImages, setSelectedImages] = useState([]);
    const [imagesData, setImagesData] = useState([]);
    // const [selectedFacilities, setSelectedFacilities] = useState([]);

    const handleTitleHidden = () => {
       if(titleHiden === 1){
        setTitleHiden(0)
       }
       else{
        setTitleHiden(1)
       }
        console.log(titleHiden)
    }
// console.log(facilitiesData)
    const handleAddToNewRoom = async (event) => {
        event.preventDefault()
        const form = event.target;
        const title = form.title.value;
        const orderBy = form.title_serial.value;
        const avaibleRooms = form.avaible_rooms.value;
        const size = form.size.value;
        const foods = form.foods.value;
        const smokPolicy = form.smok_policy.value;
        const language = form.language.value;
        const basePrice = form.base_price.value;
        const offerPrice = form.offer_price.value;
        const aduls = form.aduls.value;
        const children = form.children.value;

        const roomData = {
            title,
            hide: titleHiden,
            showTitle: titleHiden,
            order: orderBy,
            room_category_id: sendCategory.id,
            size,
            food_package: foods,
            smoking:smokPolicy,
            language: language,
            parking: 1,
            adult: aduls,
            child: children,
            price: basePrice,
            discount: offerPrice,
            available: avaibleRooms,
            facilities: selectedFacilities
        }
        try {
            const fileDataPromises = selectedImages.map((file) => {
                return new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.readAsDataURL(file);
                    reader.onloadend = () => resolve(reader.result);
                    reader.onerror = (error) => reject(error);
                });
            });

            const base64DataArray = await Promise.all(fileDataPromises);
            // setImagesData(base64DataArray)
            // console.log(base64DataArray)
            // Send the base64DataArray to your API endpoint
            // using axios or your preferred HTTP client library
            // await axios.post('/api/upload', { images: base64DataArray });

            // Clear the selected files after successful upload

            handleCreateNowRoom(roomData, base64DataArray);
        } catch (error) {
            // Handle any errors that occur during the submission
            console.error("Error sending images:", error);
        }





        // console.log("Room Data:", roomData)

        // handleCreateNowRoom(roomData, base64DataArray)

    }
    // console.log(selectedImages)
    //<<<<<<<, New room create function here >>>>>>>>>>>>
    const handleCreateNowRoom = async (roomData, base64DataArray) => {
        try {
            // Use the base64DataArray directly in your roomData
            const roomDataWithImages = {
                ...roomData,
                images: base64DataArray,
            };
            const response = await axios.post(`${BASEURL}/partner/room-details`, roomDataWithImages,
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            )
            console.log(response.data)
            // console.log(roomDataWithImages)

            Swal.fire(
                'Good job!',
                `${response.data.msg}`,
                'success'
            )
            setSelectedImages([]);
            // setImagesData([]);
            return response.data;
        }
        catch (error) {
            toast.error('Your Room Create failed!!', {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            console.log(error.response.data)
            throw new Error(error.response.data.message);
        }
    }

    // console.log(imagesData)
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
                                        <span onClick={handleTitleHidden} className="text-xs font-normal text-gray-400">Show title for your room</span>
                                        <input checked={titleHiden === 1 }  type="checkbox" className="checkbox  checkbox-xs" />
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
                                    <input value={sendCategory.name} readOnly name="category" type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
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
                                    <select name="smok_policy" className="select font-normal w-full select-sm input-bordered max-w-xs">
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
                                {/* <div className="form-control  w-full">
                                    <label className="label">
                                        <span className="label-text">Parking</span>
                                    </label>
                                    <select className="select font-normal w-full select-sm input-bordered max-w-xs">
                                        <option>Yes</option>
                                        <option>No</option>

                                    </select>
                                    <span className="label-text text-xs font-normal text-gray-500">(Is parking available to guests?)</span>
                                </div> */}
                                {/* <div className="form-control  w-full">
                                    <label className="label">
                                        <span className="label-text">Extra bed</span>
                                    </label>
                                    <select className="select font-normal w-full select-sm input-bordered max-w-xs">
                                        <option>Yes</option>
                                        <option>No</option>

                                    </select>
                                    <span className="label-text text-xs font-normal text-gray-500">(Can you provide extras beds?)</span>
                                </div> */}
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Available Room</span>
                                    </label>
                                    <input name="avaible_rooms" type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>

                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Base price per night</span>
                                    </label>
                                    <input name="base_price" type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Offer Price</span>
                                    </label>
                                    <input name="offer_price" type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 py-5 shadow-md rounded-md p-2 mt-2 ">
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
                    <RoomFacilites
                        selectedFacilities={selectedFacilities}
                        setSelectedFacilities={setSelectedFacilities}
                        facilitiesData={facilitiesData}
                    ></RoomFacilites>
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