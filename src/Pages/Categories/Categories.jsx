import { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from 'react-icons/io';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { AiOutlineCloseCircle } from 'react-icons/ai';
import { MdOutlineDeleteSweep } from "react-icons/md";
import { GiHouseKeys } from 'react-icons/gi';
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import Menu from "./Manu";
import axios from 'axios';
import BASEURL from "../../../Constants";
import Loader from "../Shared/Loader/Loader";
import ConfirmationModal from "../Shared/ConfirmationModal/ConfirmationModal";
import SaveConfirmationModal from "../Shared/SaveConfirmationModal/SaveConfirmationModal";
import CategoryDeleteConfirmation from "../ManageRoom/CategoryDeleteConfirmation/CategoryDeleteConfirmation";
import { Link } from "react-router-dom";

const Categories = () => {
    const [deleteingCategory, setDeleteingCategory] = useState(null);
    const [editCategoryName, setEditCategoryName] = useState(null);
    const [category, setCategory] = useState("");
    const [updateCategory, setUpdateCategory] = useState("");
    const [sendCategory, setSendCategory] = useState({});
    const [activeMenu, setActiveMenu] = useState('');
    const [updateCategoryOrderby, setUpdateCategoryOrderby] = useState(0);
    const [addClick, setAddClick] = useState(false);
    const [CategiryBtnActive, setCategiryBtnActive] = useState(true);
    const [addHotel, setAddHotel] = useState(false);


    const hotelId = localStorage.getItem("hotelId")
    // Confirmation modal here 
    const cencelModal = () => {
        setDeleteingCategory(null)
        setEditCategoryName(null)
    };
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
            const response = await axios.get(`${BASEURL}/partner/categories/${hotelId}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization:  localStorage.getItem("token")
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
                const response = await axios.post(`${BASEURL}/partner/create-category`, categotyData,
                    {
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                            Authorization:  localStorage.getItem("token")
                        }
                    }
                )
                toast.success(`${response.data.message}`, {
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
    //===========================================================
    //     <<<<    Category Name Update code here   >>>>
    //============================================================
    const handleCategoryUpdate = async (categoryRecive) => {
        const data = {
            name: updateCategory
        }
        // console.log(categoryRecive)
        try {
            const response = await axios.patch(`${BASEURL}/partner/update-category/${categoryRecive?._id}`, data,
                {
                    headers: {
                        Authorization:  localStorage.getItem("token")
                    }
                }
            )
            toast.success(`${response.data.message}`)
            refetch()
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
            throw new Error(error.response.data);
        }
    }
    //============================================================
    // <<<<<<<<< Category name Delete function here >>>>>>>>>>
    // ===========================================================
    const handleDeleteCategory = async (categoryInfo) => {
        // toast.success(`We are still working on it `)
        // console.log(categoryInfo)
        try {
            const response = await axios.delete(`${BASEURL}/partner/delete-category/${categoryInfo?._id}`, {
                headers: {
                    Authorization:  localStorage.getItem("token")
                }
            });

            toast.success(`${response.data.message}`)
            console.log(response.data);
            setDeleteingCategory(null)
            refetch()
            return response.data;
        } catch (error) {
            console.log(error);
        }
    }


    if (isLoading) {
        return <Loader></Loader>
        // return <p>Category Loading....</p>
    }
// console.log("data:", categoryData)
    return (
        <div className=" text-gray-600">
            <div className="rounded-xl shadow-md bg-white">
               <div className="flex items-center justify-between border-b">
               <h1 className=" text-gray-500  p-4 font-bold text-2xl flex items-center uppercase gap-5"><span>Manage Rooms!</span><Link className="text-xs mt-2 font-bold text-blue-500 rounded-full border-blue-600 px-4 uppercase border-2" to="/company/room-policy">Room Policy</Link> </h1>
               <span className="text-blue-400 p-4 font-bold text-2xl"><GiHouseKeys /></span>
               </div>
                <div className="flex gap-3 items-center   border_radian ">
                    {
                        categoryData?.data &&
                        <div onClick={hendleCategory} className="flex items-center gap-0 flex-wrap  category_title_container">
                            <span className=" px-3 font-bold uppercase text-blue-600">Type :</span>
                            {
                                categoryData?.data?.map((category, i) => {
                                    return (
                                        <div key={i} className="flex items-center gap-1">
                                            <h3 onClick={() => handleMenuClick(category)} className={`h-12 flex items-center gap-1 font-bold px-3  category_items ${activeMenu === category.name ? "category_items_active" : ""}`}>
                                                <span className={`border rounded-full w-4 h-4 text-center flex items-center justify-center ${activeMenu === category.name ? "bg-blue-400 text-white" : ""}  text-[10px] mr-1`}>{i + 1}</span>
                                                {category.name}
                                            </h3>

                                            {/*<<<<<<<<<<< Room Category Update from here >>>>>>>>>>> */}
                                            <div className="dropdown dropdown-end">
                                                <label tabIndex={0} className="cursor-pointer">
                                                    <BsThreeDotsVertical />
                                                </label>
                                                <div tabIndex={0} className="mt-3 z-[1] card card-compact dropdown-content w-64 bg-white  shadow">
                                                    <div className="p-5 flex flex-col gap-4">
                                                        <div className="flex items-center gap-2">
                                                            <span className="w-14 text-xs font-semibold">Type:</span>
                                                            <input defaultValue={category?.name} onChange={(e) => setUpdateCategory(e.target.value)} type="text" placeholder="Room type" className="input input-xs input-bordered w-full pl-2" />
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="w-14 text-xs font-semibold">SL No:</span>
                                                            <input defaultValue={category?.oreder} value={updateCategoryOrderby} onChange={(e) => setUpdateCategoryOrderby(e.target.value)} type="number" placeholder="sl no" className="input input-xs input-bordered w-full pl-2 " />
                                                        </div>
                                                        <div className="flex items-center justify-between gap-2 border-t-2 pt-2">
                                                            <label onClick={() => setDeleteingCategory(category)} htmlFor="confirmation-modal" className='text-2xl cursor-pointer hover:text-blue-400'><MdOutlineDeleteSweep /></label>
                                                            <label onClick={() => setEditCategoryName(category)} htmlFor="confirmation-modal" className='bg-green-500 text-white font-bold rounded-md shadow-md text-xs p-[3px] px-2 hover:bg-green-600 cursor-pointer transition hover:shadow-xl'>Update</label>
                                                        </div>

                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            }

                            {
                                CategiryBtnActive ?
                                    <label title="Create a new room type" onClick={handleCategoryBtnActive} htmlFor="my-modal-3" className="p-1 text-gray-400 font-semibold text-2xl cursor-pointer rounded-md shadow-xl block ml-3 "><IoIosAddCircleOutline /></label>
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
            {
                deleteingCategory && <CategoryDeleteConfirmation
                    title={`Are you sure you want to delete?`}
                    message={`If you delete ${deleteingCategory?.name} Category and This category all rooms. It cannot be undon`}
                    closeModal={cencelModal}
                    successAction={handleDeleteCategory}
                    successButton={`Delete`}
                    modalData={deleteingCategory}
                ></CategoryDeleteConfirmation>
            }
            {/* This modul for category name update  */}
            {
                editCategoryName && <SaveConfirmationModal
                    title={`Are you sure you want to Update category name?`}
                    message={`Your new category name is ${updateCategory}`}
                    closeModal={cencelModal}
                    successAction={handleCategoryUpdate}
                    successButton={`Confirme`}
                    modalData={editCategoryName}
                ></SaveConfirmationModal>
            }
        </div>

    )
}
export default Categories;