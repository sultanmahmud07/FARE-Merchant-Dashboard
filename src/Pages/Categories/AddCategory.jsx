import { useState } from "react";
import RoomFacilites from "./RoomFacilites";
// import TabBoxs from "./CategoriesType";

const AddCategory = () => {
    const [selectedImages, setSelectedImages] = useState([]);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        setSelectedImages([...selectedImages, ...files]);
    };

    const removeImage = (index) => {
        const updatedImages = [...selectedImages];
        updatedImages.splice(index, 1);
        setSelectedImages(updatedImages);
    };


    const handleAddToNewRoom = (event) => {
        event.preventDefault()
    }

    return (
        <div>
            <div className="mb-16">
                <div className="mt-5 mb-3">

                </div>
                {/* <h2 className="text-black text-xl font-bold my-4">Deluxe Couple AC Category Room Added</h2> */}
                <form>
                    <div className=" w-full bg-white shadow rounded-xl my-4">
                        <h3 className="px-5 py-2 add_h_d_heater bg-green-50"><span className="text-xs text-gray-700 font-semibold">This is the name guests will see on the Fare.com website</span></h3>
                        <div className="p-5">
                        <label className="label font-bold justify-start items-center gap-6">
                            <span className="label-text">Hotel Title</span> 
                        </label>
                        <input name="title" type="text" placeholder="enter your title" className="input input-sm outline-none p-2 w-full h-full " />
                        </div>
                    </div>
                    <div className="input-container grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div className="bg-white rounded-xl relative">
                            <h5 className="add_h_d_heater font-bold py-3 p-5 bg-green-50 text-xl">Room Details</h5>
                            <div className="input_container p-5">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 ">
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Room type</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Room size (Optional)</span>
                                        </label>
                                        <input type="text" placeholder="Square feet" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text"> Foods</span>
                                        </label>
                                        <select className="select font-normal w-full select-sm input-bordered max-w-xs">
                                            <option>Breakfast Included</option>
                                            <option>Dinner Included</option>

                                        </select>
                                    </div>
                                    <div className="form-control  w-full">
                                        <label className="label">
                                            <span className="label-text">Smoking policy</span>
                                        </label>
                                        <select className="select font-normal w-full select-sm input-bordered max-w-xs">
                                            <option>Non-Smoking Room</option>
                                            <option>Allow-Smoking Room</option>

                                        </select>
                                    </div>
                                    <div className="form-control  w-full">
                                        <label className="label">
                                            <span className="label-text">Languages Spken</span>

                                        </label>
                                        <select className="select font-normal w-full select-sm input-bordered max-w-xs">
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
                                            <span className="label-text">Aduls</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Children</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Base price per night</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Offer Price</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>

                                </div>
                                {/* upload image input fild */}
                                <div>
                                    <h2 className=" font-semibold my-4">Select multiple pictures for your room </h2>
                                    <div className="bg-white p-4 rounded-lg shadow-lg">
                                        <div className="flex flex-wrap">
                                            {selectedImages.map((image, index) => (
                                                <div key={index} className="w-1/4 p-2 relative">
                                                    <img
                                                        src={URL.createObjectURL(image)}
                                                        alt={`Selected Image ${index + 1}`}
                                                        className="w-full h-auto rounded-lg shadow-md"
                                                    />
                                                    <button
                                                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1"
                                                        onClick={() => removeImage(index)}
                                                    >
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            className="h-4 w-4"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                            stroke="currentColor"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M6 18L18 6M6 6l12 12"
                                                            />
                                                        </svg>
                                                    </button>
                                                </div>
                                            ))}
                                            <div className="w-full p-2 flex justify-center items-center">
                                                <label
                                                    htmlFor="image-input"
                                                    className="flex items-center justify-center w-full  rounded-lg cursor-pointer border-2 border-dashed border-gray-300 hover:bg-gray-200 px-4 py-2 transition duration-300"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="h-8 w-8 text-gray-400 mr-2"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                                        />
                                                    </svg>
                                                    <span className="text-gray-600">
                                                        {selectedImages.length > 0 ? 'Add more images' : 'Upload images'}
                                                    </span>
                                                    <input
                                                        id="image-input"
                                                        type="file"
                                                        accept="image/*"
                                                        multiple
                                                        className="sr-only"
                                                        onChange={handleImageChange}
                                                    />
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="  w-full flex justify-center items-center left-0">
                                <input onSubmit={handleAddToNewRoom} className="w-11/12  create_room_btn font-bold " type="submit" value="Create a room"></input>
                            </div>
                        </div>

                        <RoomFacilites></RoomFacilites>
                    </div>
                    {/* <div className="  w-full flex justify-center items-center left-0">
                                <input onSubmit={handleAddToNewRoom} className="w-11/12  create_room_btn font-bold " type="submit" value="Create a room"></input>
                            </div> */}
                </form>
            </div>
        </div>
    )
}
export default AddCategory;