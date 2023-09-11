import { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from 'react-icons/io';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { AiOutlineCloseCircle } from 'react-icons/ai';
import { GiHouseKeys } from 'react-icons/gi';
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import Menu from "./Manu";
import axios from 'axios';
import BASEURL from "../../../Constants";
import Loader from "../Shared/Loader/Loader";

const Categories = () => {
    const [category, setCategory] = useState("");
    const [sendCategory, setSendCategory] = useState({});
    const [activeMenu, setActiveMenu] = useState('');
    const [addClick, setAddClick] = useState(false);
    const [CategiryBtnActive, setCategiryBtnActive] = useState(true);
    const [addHotel, setAddHotel] = useState(false);


    const hotelId = localStorage.getItem("hotelId")
    const handleCategoryBtnActive = () => {
        setCategiryBtnActive(false)
    }
    const hendleCategory = () => {
        setAddClick(true)
    }

    const hendleAddHotel = () => {
        setAddHotel(!addHotel)
    }
    const handleMenuClick = (category) => {
        setActiveMenu(category.name);
        setSendCategory(category)
    };

    // <<<<<<<<< Category Data Recived >>>>>>>>>>
    const { data: categoryData = [], refetch, isLoading } = useQuery({
        queryKey: ['categoryData'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/partner-room-category`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            )
            return response.data;
        }
    })

    //<<<<<<<<<<<< Create Hotel Category Items >>>>>>>>>>>>>>
    const handleAddCategories = async (event) => {
        event.preventDefault();
        if (category) {
            const categotyData = {
                hotel_id: hotelId,
                name: category
            }
            try {
                const response = await axios.post(`${BASEURL}/partner/partner-room-category`, categotyData,
                    {
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                            Authorization: "Bearer " + localStorage.getItem("token")
                        }
                    }
                )
                toast.success(`${response.data.msg}`, {
                    position: "top-center",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                });
                refetch()
                console.log(response.data)
                setCategiryBtnActive(true)
                return response.data;
            }
            catch (error) {
                toast.error('Your Category Create failed!!', {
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
        else {
            toast.error("Please provide category name!!")
        }
    }

    if (isLoading) {
        return <Loader></Loader>
    }

    return (
        <div className=" text-gray-600">
            <div className="rounded-xl shadow-md bg-white">
            <h1 className=" text-gray-500 border-b p-4 font-bold text-2xl flex items-center justify-between"><span>Manage your property rooms!</span> <span className="text-blue-400"><GiHouseKeys/></span></h1>
                <div className="flex gap-3 items-center   border_radian ">
                    {
                        categoryData &&
                        <div onClick={hendleCategory} className="flex items-center gap-3  category_title_container">
                            {
                                categoryData.map((category, i) => {
                                    return (
                                        <div key={i} className="flex items-center gap-1">
                                            <h3 onClick={() => handleMenuClick(category)} className={`h-12 flex items-center font-bold px-4 category_items ${activeMenu === category.name ? "category_items_active" : ""}`}>
                                                {/* <span className={`border rounded-full w-4 h-4 text-center flex items-center justify-center ${activeMenu === category.name ? "bg-blue-400" : ""}  text-[10px] mr-1`}>{category.id}</span> */}
                                                {category.name}
                                            </h3>
                                            <div className="dropdown dropdown-end">
                                                <label tabIndex={0} className="">
                                                    <BsThreeDotsVertical />
                                                </label>
                                                <div tabIndex={0} className="mt-3 z-[1] card card-compact dropdown-content w-52 bg-base-100 shadow">
                                                    <div className="card-body">
                                                        <button>Delete</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            }

                            {
                                CategiryBtnActive ?
                                    <label onClick={handleCategoryBtnActive} htmlFor="my-modal-3" className="p-1 text-gray-400 font-semibold text-2xl cursor-pointer rounded-md shadow-xl block ml-3 "><IoIosAddCircleOutline /></label>
                                    :
                                    <div className="relative w-52 cread_category_box shadow-md rounded-xl">
                                        <input value={category} required onChange={(e) => setCategory(e.target.value)} name="facility" type="text" placeholder="Category Name" className="input input-xs input-bordered outline-none f_input w-full pr-16" />
                                        <input required name="order-no" type="number" placeholder="Order by" className="input absolute input-xs rounded-l-none outline-none f_input2 border-none right-1 top-[1px] w-1/2" />
                                        <button onClick={handleAddCategories} className=" bg-cyan-200 text-gray-500 font-bold input-xs absolute top-0 right-0 f_btn rounded-l-none cursor-pointer">Create</button>
                                        <span onClick={(e) => setCategiryBtnActive(true)} className="absolute top-[2px] cursor-pointer right-[-25px] text-red-400 text-xl font-semibold"><AiOutlineCloseCircle /></span>
                                    </div>
                            }
                        </div>
                    }
                </div>
                {/* <SliderTest></SliderTest> */}
                <div className="">
                    {
                        addClick ?
                            <div onClick={hendleAddHotel}>
                                <Menu
                                    sendCategory={sendCategory}
                                // roomTitles={roomTitles}

                                />
                            </div>
                            :
                            <p className="text-gray-300 font-bold text-3xl text-center lg:py-40 lg:pb-52 py-8">Please select a category!</p>
                    }


                </div>
            </div>
        </div>

    )
}
export default Categories;