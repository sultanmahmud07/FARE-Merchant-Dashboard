import RoomFacilites from "./RoomFacilites";
import ImageSelectBox from "./ImageSelectBox";
import { useEffect, useState } from "react";
import Swal from 'sweetalert2'
import axios from 'axios';
import FasilitesTestingComponent from "./FacilitesTesting/FasiltesTestingComponent";
import BASEURL from "../../../Constants";
import { toast } from "react-hot-toast";
import Loader from "../Shared/Loader/Loader";

const CreateNewRoom = ({ ModifyCatergoryDataFetch, facilitiesData, sendCategory }) => {
    const [selectedFacilities, setSelectedFacilities] = useState([]);
    const [titleHiden, setTitleHiden] = useState(1);
    const [selectedImages, setSelectedImages] = useState([]);
    const [imagesData, setImagesData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const hotelId = localStorage.getItem("hotelId")
    const [basePrice, setBasePrice] = useState('');
    const [discount, setDiscount] = useState('');
    const [netPrice, setNetPrice] = useState(0);

    const formData = new FormData();
    useEffect(() => {
        // Calculate discount automatically when base price or net price changes
        calculateDiscount(basePrice, netPrice);
    }, [basePrice, netPrice]);

    const handleBasePriceChange = (e) => {
        const price = parseFloat(e.target.value);
        setBasePrice(price);
        // Calculate net price automatically when base price changes
        calculateNetPrice(price, discount);
    };

    const handleDiscountChange = (e) => {
        const discountValue = parseFloat(e.target.value);
        setDiscount(discountValue);
        // Calculate net price automatically when discount changes
        calculateNetPrice(basePrice, discountValue);
    };

    const handleNetPriceChange = (e) => {
        const price = parseFloat(e.target.value);
        setNetPrice(price);
        // Calculate discount automatically when net price changes
        calculateDiscount(basePrice, price);
    };

    const calculateNetPrice = (price, discountValue) => {
        const discountedPrice = price - (price * discountValue) / 100;
        setNetPrice(discountedPrice);
    };

    const calculateDiscount = (price, netPrice) => {
        if (price !== 0) {
            const calculatedDiscount = ((price - netPrice) / price) * 100;
            setDiscount(calculatedDiscount);
        }
    };

    const handleTitleHidden = () => {
        if (titleHiden == 1) {
            setTitleHiden(0)
        }
        else {
            setTitleHiden(1)
        }
        console.log(titleHiden)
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
            room_view_title: view,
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
            discValue: discount,
            basePrice: basePrice,
            roomPrice: netPrice,
            // discount: offerPrice,
            available: avaibleRooms,
            roomFacilities: selectedFacilities
        }

        handleCreateNowRoom(roomData, selectedImages);
    }

    //<<<<<<<=============== New room create function here ===========>>>>>>>>>>>>
    const handleCreateNowRoom = async (roomData, selectedImages) => {
        setIsLoading(true)
        // Make image stactur 
        const imagesArrayOfObjects = selectedImages.map((image, index) => {
            return { order: index + 1, imageUrl: image };
        });

        try {
            if (selectedImages) {
                //   formData.append('images', arrayOfObjects);
                selectedImages.forEach((base64String) => {
                    formData.append('images', base64String); // Append base64 string of images
                });

            }
            formData.append('data', JSON.stringify(roomData));
            const response = await axios.post(`${BASEURL}/partner/create-room`, formData,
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
                                    <input required name="size" type="number" placeholder="Square feet" className="input input-sm   input-bordered w-full" />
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
                                        <span className="label-text">Base Rate</span>
                                    </label>
                                    <input
                                        name="base_price"
                                        required
                                        type="number"
                                        placeholder="0.00 BDT"
                                        className="input input-sm input-bordered w-full"
                                        value={basePrice}
                                        onChange={handleBasePriceChange}
                                    />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text font-semibold">Net Price</span>
                                    </label>
                                    <input
                                        name="net_price"
                                        required
                                        type="number"
                                        placeholder="0.00"
                                        className="input font-bold input-sm input-bordered w-full"
                                        value={netPrice}
                                        onChange={handleNetPriceChange}
                                    />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Discount (%)</span>
                                    </label>
                                    <input
                                        name="discount"
                                        required
                                        type="number"
                                        placeholder="0 %"
                                        className="input input-sm input-bordered w-full"
                                        value={discount}
                                        onChange={handleDiscountChange}
                                    />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Available Room</span>
                                    </label>
                                    <input name="avaible_rooms" required type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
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
                </div>
            </form>
        </div>
    )
}
export default CreateNewRoom;