import { useState } from "react";
import RoomFacilites from "./RoomFacilites";
// import TabBoxs from "./CategoriesType";

const AddCategory = () => {
    const [titles, setTitles] = useState([]);

    const handleTitle = (event) => {
        event.preventDefault()
        const form = event.target;
        const id = form.id.value;
        const title_text = form.title.value;
        // const title = {
        //     id,
        //     title: title_text
        // }
        // setTitles(...titles,title)
    }
    console.log(titles)
    return (
        <div>
            <div className="mb-16">
                <div className="mt-5 mb-3">

                </div>
                {/* <h2 className="text-black text-xl font-bold my-4">Deluxe Couple AC Category Room Added</h2> */}
                <form>
                    <div className=" w-full my-4">
                        <label className="label font-bold">
                            <span className="label-text">Hotel Title</span>
                        </label>
                        <input name="title" type="text" placeholder="enter your title" className="outline-none p-2 w-full h-full " />
                    </div>
                    <div className="input-container grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div className="bg-white rounded-xl relative">
                            <h5 className="add_h_d_heater font-bold py-3 p-5 bg-green-50 text-xl">Room Details</h5>
                            <div className="input_container p-5">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 ">
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Room Name</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Room Capacity</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Old Price</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Offer Price</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text"> Foods</span>
                                        </label>
                                        <select className="select w-full select-sm input-bordered max-w-xs">
                                            <option>Breakfast Included</option>
                                            <option>Dinner Included</option>

                                        </select>
                                    </div>
                                    <div className="form-control  w-full">
                                        <label className="label">
                                            <span className="label-text">Smoking</span>
                                        </label>
                                        <select className="select w-full select-sm input-bordered max-w-xs">
                                            <option>Non-Smoking Room</option>
                                            <option>Allow-Smoking Room</option>

                                        </select>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Quentity</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Aduls</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text"> Children</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Gest</span>
                                        </label>
                                        <input type="text" placeholder="Type here" className="input input-sm   input-bordered w-full" />
                                    </div>
                                </div>
                            </div>
                            
                    <div className=" absolute bottom-5 w-full flex justify-center items-center left-0">
                        <input className="w-11/12 p-4 rounded-lg  transition bg-blue-500 hover:bg-green-600 text-white font-bold " type="submit" value="Add now room"></input>
                    </div>
                        </div>

                        <RoomFacilites></RoomFacilites>
                    </div>

                </form>
            </div>
        </div>
    )
}
export default AddCategory;