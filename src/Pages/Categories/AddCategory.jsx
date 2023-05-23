import { useState } from "react";
import RoomFacilites from "./RoomFacilites";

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
            <div className="">
                <div className="mt-5">
                    <div className="form-control w-full">
                        <label className="label font-bold">
                            <span className="label-text">Hotel Title</span>
                        </label>
                        <form onSubmit={handleTitle} className="relative h-12 flex shadow rounded-md">
                            <input name="title" type="text" placeholder="enter your title" className="outline-none p-2 w-2/3 h-full pr-16" />
                            <input name="id" type="text" placeholder="serial number" className="outline-none p-2 w-1/3 h-full pr-16" />
                            {/* <button className="btn  absolute top-0 right-0 rounded-l-none">add</button> */}
                            <input className="btn  absolute top-0 right-0 rounded-l-none" type="submit" value="Add" />
                        </form>
                    </div>
                </div>
                {/* <h2 className="text-black text-xl font-bold my-4">Deluxe Couple AC Category Room Added</h2> */}
                <form>
                    <div className="input-container grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div className="">
                            <h5 className="font-bold my-4 text-xl">Room Details</h5>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Room Name</span>
                                    </label>
                                    <input type="text" placeholder="Type here" className="input input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Room Capacity</span>
                                    </label>
                                    <input type="text" placeholder="Type here" className="input input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text"> Foods</span>
                                    </label>
                                    <select className="select w-full max-w-xs">
                                        <option>Breakfast Included</option>
                                        <option>Dinner Included</option>

                                    </select>
                                </div>
                                <div className="form-control  w-full">
                                    <label className="label">
                                        <span className="label-text">Smoking</span>
                                    </label>
                                    <select className="select w-full max-w-xs">
                                        <option>Non-Smoking Room</option>
                                        <option>Allow-Smoking Room</option>

                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Old Price</span>
                                    </label>
                                    <input type="text" placeholder="Type here" className="input input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">New Price</span>
                                    </label>
                                    <input type="text" placeholder="Type here" className="input input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text">Adults</span>
                                    </label>
                                    <input type="text" placeholder="Type here" className="input input-bordered w-full" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text"> Children</span>
                                    </label>
                                    <input type="text" placeholder="Type here" className="input input-bordered w-full" />
                                </div>
                            </div>
                            <div className="mt-28">
                                <input className="w-36 p-4 rounded-lg bg-primary transition hover:bg-green-600 text-white font-bold " type="submit" value="Add now room"></input>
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