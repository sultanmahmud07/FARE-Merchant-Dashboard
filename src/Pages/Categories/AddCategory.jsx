import RoomFacilites from "./RoomFacilites";
import ImageSelectBox from "./ImageSelectBox";
import { useState } from "react";
import Swal from 'sweetalert2'
import axios from 'axios';
import FasilitesTestingComponent from "./FacilitesTesting/FasiltesTestingComponent";
import BASEURL from "../../../Constants";
import { toast } from "react-hot-toast";
import Loader from "../Shared/Loader/Loader";

const AddCategory = ({ ModifyCatergoryDataFetch, facilitiesData, sendCategory }) => {
    const [selectedFacilities, setSelectedFacilities] = useState([]);
    const [titleHiden, setTitleHiden] = useState(1);
    const [selectedImages, setSelectedImages] = useState([]);
    const [imagesData, setImagesData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const hotelId = localStorage.getItem("hotelId")
    const formData = new FormData();

    const handleTitleHidden = () => {
        if (titleHiden == 1) {
            setTitleHiden(0)
        }
        else {
            setTitleHiden(1)
        }
        // console.log(titleHiden)
    }
    const handleAddToNewRoom = async (event) => {
        event.preventDefault()
        const form = event.target;
        const view = form.view.value;
        const bed = form.bed.value;
        const title = form.title.value;
        const orderBy = form.title_serial.value;
        const avaibleRooms = form.avaible_rooms.value;
        const size = form.size.value;
        const foods = form.foods.value;
        const smokPolicy = form.smok_policy.value;
        const language = form.language.value;
        const basePrice = form.base_price.value;
        // const offerPrice = form.offer_price.value;
        const aduls = form.aduls.value;
        const children = form.children.value;

        const roomData = {
            bed_type: bed,
            room_view_title:view,
            title,
            hide: titleHiden,
            // showTitle: titleHiden,
            order: orderBy,
            hotel_id: hotelId,
            room_category_id: sendCategory._id,
            size,
            food_package: foods,
            smoking: smokPolicy,
            language: language,
            parking: 1,
            adult: aduls,
            child: children,
            roomPrice: basePrice,
            // discount: offerPrice,
            available: avaibleRooms,
            roomFacilities: selectedFacilities
        }

        try {
            setIsLoading(true)
            const fileDataPromises = selectedImages.map((file) => {
                return new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.readAsDataURL(file);
                    reader.onloadend = () => resolve(reader.result);
                    reader.onerror = (error) => reject(error);
                });
            });

            const base64DataArray = await Promise.all(fileDataPromises);

            handleCreateNowRoom(roomData, base64DataArray);
        } catch (error) {
            console.error("Error sending images:", error);
        }
    }

    //<<<<<<<, New room create function here >>>>>>>>>>>>
    const handleCreateNowRoom = async (roomData, base64DataArray) => {
        setIsLoading(true)
        // console.log(sendCategory.id)
        const arrayOfObjects = base64DataArray.map((base64String, index) => {
            return { order: index + 1, imageUrl: base64String };
        });

        try {
            // Use the base64DataArray directly in your roomData
            const roomDataWithImages = {
                ...roomData,
                images: arrayOfObjects,
            };
            console.log(arrayOfObjects)

            formData.append('data', JSON.stringify(roomData));
            const response = await axios.post(`${BASEUR}/partner/create-room`, formData,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            // refetch()
            ModifyCatergoryDataFetch(sendCategory._id)
            Swal.fire(
                'Good job!',
                `${response.data.message}`,
                'success'
            )
            setSelectedImages([]);
            setIsLoading(false)
            console.log(response.data)
            return response.data;
        }
        catch (error) {
            toast.error(`${error.response.data.message}`, {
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
            setIsLoading(false)
            throw new Error(error.response.data);
        }

    }

    // console.log(selectedFacilities)
    if (isLoading) {
        return <Loader></Loader>
    }
    return (
        <div className="mb-16 p-5">
            <form onSubmit={handleAddToNewRoom}>
                <h2 className="font-bold text-blue-400 text-lg"><span className="text-black font-semibold">Room type: </span>{sendCategory.name}</h2>
                <div className=" w-full bg-white shadow-md  rounded-xl my-4">
                    <h3 className="px-5 py-2 add_h_d_heater bg-[#EDF2F9]"><span className="text-xs text-gray-700 font-semibold">This is the name guests will see on the Fare.com website</span></h3>
                    <div className="grid grid-cols-2 px-5 pb-7">
                        <div className="">
                            <label className="label font-bold justify-start items-center gap-6">
                                <span className="label-text">Room Title</span>
                                <div className="form-control h-5">
                                    <label className="label cursor-pointer gap-2 h-5">
                                        <span onClick={handleTitleHidden} className="text-xs font-normal text-gray-400">Show title for your room</span>
                                        <input checked={titleHiden === 1} type="checkbox" className="checkbox  checkbox-xs" />
                                    </label>
                                </div>
                            </label>
                            <input name="title" required type="text" placeholder="Enter room title name" className="input input-sm   input-bordered w-full  " />
                        </div>
                        <div className="">
                            <label className="label font-bold justify-start items-center gap-6">
                                <span className="label-text">Order By</span>
                            </label>
                            <input required name="title_serial" type="text" placeholder="Enter Serial No" className="input input-sm   input-bordered w-full  " />
                        </div>
                    </div>
                </div>
                {/* Room DEtails container box  */}
                <div className="input-container grid grid-cols-1 lg:grid-cols-2 gap-5 ">
                    <div className="bg-white pb-[90px] rounded-xl shadow-xl relative">
                        <h5 className="add_h_d_heater font-bold py-3 p-5 bg-[#EDF2F9] text-xl">Room Details</h5>
                        <div className="input_container p-5">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 ">
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Room view</span>
                                    </label>
                                    <input name="view" required type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Bed type</span>
                                    </label>
                                    <input name="bed" required type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Room size (Optional)</span>
                                    </label>
                                    <input required name="size" type="text" placeholder="Square feet" className="input input-sm   input-bordered w-full" />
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
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Available Room</span>
                                    </label>
                                    <input name="avaible_rooms" required type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>

                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Base price per night</span>
                                    </label>
                                    <input name="base_price" required type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 py-5 shadow-md rounded-md p-2 mt-2 ">
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Aduls</span>
                                    </label>
                                    <input name="aduls" required type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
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
                        <div className=" absolute w-full flex justify-center items-center bottom-2 left-0">
                            <input className="w-11/12  create_room_btn font-bold " type="submit" value={isLoading ? "Loading" : "Create a room"}></input>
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