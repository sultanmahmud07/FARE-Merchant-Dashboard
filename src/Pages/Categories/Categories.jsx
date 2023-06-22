import { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from 'react-icons/io';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { AiOutlineCloseCircle } from 'react-icons/ai';
import AddCategory from "./AddCategory";
import Menu from "./Manu";
import { toast } from "react-hot-toast";
import axios from 'axios';
import BASEURL from "../../../Constants";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";
import SliderTest from "./SliderTest/SliderTest";
import Loader from "../Shared/Loader/Loader";

const Categories = () => {
    const [category, setCategory] = useState("");
    const [sendCategory, setSendCategory] = useState({});
    // const [categoryId, setCategoryId] = useState({});
    const [categoryData, setCategoryData] = useState();
    const [activeMenu, setActiveMenu] = useState('');
    const [addClick, setAddClick] = useState(false);
    const [CategiryBtnActive, setCategiryBtnActive] = useState(true);
    const [addHotel, setAddHotel] = useState(false);
    const [loading, setLoading] = useState(false);


    const roomTitles = [
        {
            title: 'Suite with pool',
            room_type: "Dubble Room",
            room_size: "240",
            food: ["Breckfast includ"],
            dring: [],
            smocking: [],
            extra_bed: [],
            parking: [],
            childen: 2,
            old_price: 5999,
            offer_Price: 4579,
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max200/188607767.jpg?k=0c892cec9cc7830e3d7a018b3ad0a0864dc60750f506e6600ec2ba01f63a2226&o=&hp=1",
                "https://pix10.agoda.net/hotelImages/6592334/-1/e7781682f14540cc20996da517bdbc97.jpg?ca=8&ce=1&s=414x232",
                "https://pix10.agoda.net/hotelImages/659/6592334/6592334_19022704090072546036.jpg?ca=7&ce=1&s=414x232&ar=16x9",
                "https://pix10.agoda.net/hotelImages/6592334/-1/e7781682f14540cc20996da517bdbc97.jpg?ca=8&ce=1&s=414x232",
                "https://ik.imgkit.net/3vlqs5axxjf/external/ik-seo/http://media.iceportal.com/115711/photos/66000113_XL/Legacy-Hotel-at-IMG-Academy-Pool.jpg?tr=w-780%2Ch-437%2Cfo-auto"

            ],
            content: 'This is the content for the Home menu item.',
        },
        {
            title: 'King Suite',
            room_type: "Dubble Room",
            room_size: "440",
            food: ["Breckfast includ"],
            dring: [],
            smocking: [],
            extra_bed: [],
            parking: [],
            childen: 2,
            old_price: 5999,
            offer_Price: 4579,
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max200/188607767.jpg?k=0c892cec9cc7830e3d7a018b3ad0a0864dc60750f506e6600ec2ba01f63a2226&o=&hp=1",
                "https://pix10.agoda.net/hotelImages/6592334/-1/e7781682f14540cc20996da517bdbc97.jpg?ca=8&ce=1&s=414x232",
                "https://pix10.agoda.net/hotelImages/659/6592334/6592334_19022704090072546036.jpg?ca=7&ce=1&s=414x232&ar=16x9",
                "https://pix10.agoda.net/hotelImages/6592334/-1/e7781682f14540cc20996da517bdbc97.jpg?ca=8&ce=1&s=414x232",
                "https://ik.imgkit.net/3vlqs5axxjf/external/ik-seo/http://media.iceportal.com/115711/photos/66000113_XL/Legacy-Hotel-at-IMG-Academy-Pool.jpg?tr=w-780%2Ch-437%2Cfo-auto"

            ],
            content: 'This is the content for the About menu item.',
        },
        {
            title: 'Farm stay',
            room_type: "Dubble Room",
            room_size: "100",
            food: ["Breckfast includ"],
            dring: [],
            smocking: [],
            extra_bed: [],
            parking: [],
            childen: 2,
            old_price: 5999,
            offer_Price: 4579,
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max200/188607767.jpg?k=0c892cec9cc7830e3d7a018b3ad0a0864dc60750f506e6600ec2ba01f63a2226&o=&hp=1",
                "https://pix10.agoda.net/hotelImages/6592334/-1/e7781682f14540cc20996da517bdbc97.jpg?ca=8&ce=1&s=414x232",
                "https://pix10.agoda.net/hotelImages/659/6592334/6592334_19022704090072546036.jpg?ca=7&ce=1&s=414x232&ar=16x9",
                "https://pix10.agoda.net/hotelImages/6592334/-1/e7781682f14540cc20996da517bdbc97.jpg?ca=8&ce=1&s=414x232",
                "https://ik.imgkit.net/3vlqs5axxjf/external/ik-seo/http://media.iceportal.com/115711/photos/66000113_XL/Legacy-Hotel-at-IMG-Academy-Pool.jpg?tr=w-780%2Ch-437%2Cfo-auto"

            ],
            content: 'This is the content for the Services menu item.',
        },
        {
            title: 'Farm stay with belconi',
            room_type: "Dubble Room",
            room_size: "140",
            food: ["Breckfast includ"],
            dring: [],
            smocking: [],
            extra_bed: [],
            parking: [],
            childen: 2,
            old_price: 5999,
            offer_Price: 4579,
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max200/188607767.jpg?k=0c892cec9cc7830e3d7a018b3ad0a0864dc60750f506e6600ec2ba01f63a2226&o=&hp=1",
                "https://pix10.agoda.net/hotelImages/6592334/-1/e7781682f14540cc20996da517bdbc97.jpg?ca=8&ce=1&s=414x232",
                "https://pix10.agoda.net/hotelImages/659/6592334/6592334_19022704090072546036.jpg?ca=7&ce=1&s=414x232&ar=16x9",
                "https://pix10.agoda.net/hotelImages/6592334/-1/e7781682f14540cc20996da517bdbc97.jpg?ca=8&ce=1&s=414x232",
                "https://ik.imgkit.net/3vlqs5axxjf/external/ik-seo/http://media.iceportal.com/115711/photos/66000113_XL/Legacy-Hotel-at-IMG-Academy-Pool.jpg?tr=w-780%2Ch-437%2Cfo-auto"

            ],
            content: 'This is the content for the Services menu item.',
        },
        {
            title: 'Boutique hotel',
            room_type: "Dubble Room",
            room_size: "200",
            food: ["Breckfast includ"],
            dring: [],
            smocking: [],
            extra_bed: [],
            parking: [],
            childen: 2,
            old_price: 5999,
            offer_Price: 4579,
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max200/188607767.jpg?k=0c892cec9cc7830e3d7a018b3ad0a0864dc60750f506e6600ec2ba01f63a2226&o=&hp=1",
                "https://pix10.agoda.net/hotelImages/6592334/-1/e7781682f14540cc20996da517bdbc97.jpg?ca=8&ce=1&s=414x232",
                "https://pix10.agoda.net/hotelImages/659/6592334/6592334_19022704090072546036.jpg?ca=7&ce=1&s=414x232&ar=16x9",
                "https://pix10.agoda.net/hotelImages/6592334/-1/e7781682f14540cc20996da517bdbc97.jpg?ca=8&ce=1&s=414x232",
                "https://ik.imgkit.net/3vlqs5axxjf/external/ik-seo/http://media.iceportal.com/115711/photos/66000113_XL/Legacy-Hotel-at-IMG-Academy-Pool.jpg?tr=w-780%2Ch-437%2Cfo-auto"

            ],
            content: 'This is the content for the Contact menu item.',
        },
    ];

    // localStorage.setItem('id',  id)
    // localStorage.setItem('name', name)
    // localStorage.setItem('token', token)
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
        // console.log(category)
    };

    //<<<<<<<<<<<< Create Hotel Category Items >>>>>>>>>>>>>>
    const handleAddCategories = async (event) => {
        event.preventDefault();
        if (category) {
            const categotyData = {
                hotel_id: hotelId,
                name: category
            }
            try {
                const response = await axios.post(`${BASEURL}/partner/room-category`, categotyData,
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

    // <<<<<<<<< Category Data Recived >>>>>>>>>>
    const catergoryDataFetch = async () => {
        try {

            const response = await axios.get(`${BASEURL}/partner/room-category`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            )
            setLoading(true)
            setCategoryData(response?.data)
            setLoading(false)

            // console.log(response.data)


            return response.data;
        }
        catch (error) {
            console.log(error.response.data)
            throw new Error(error.response.data.message);
        }
    }


    useEffect(() => {
        setLoading(true)
        catergoryDataFetch();

    }, [])

    if (loading) {
        return <Loader></Loader>
    }

    return (
        <div>
            <h1 className="my-3 text-gray-600 font-bold text-2xl">Create Your Hotel Categories</h1>
            <div className="rounded-xl shadow-md bg-white">
                <div className="flex gap-3 items-center   border_radian ">
                    {
                        categoryData &&
                        <div onClick={hendleCategory} className="flex items-center gap-3 mt-2 category_title_container">
                            {
                                categoryData.map((category, i) => {
                                    return (
                                        <div key={i} className="flex items-center gap-1">
                                            <h3 onClick={() => handleMenuClick(category)} className={`h-12 flex items-center font-bold px-2 category_items ${activeMenu === category.name ? "category_items_active" : ""}`}>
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
                                    <div className="relative">
                                        <input value={category} required onChange={(e) => setCategory(e.target.value)} name="facility" type="text" placeholder="create a new category" className="input input-xs input-bordered outline-none f_input w-full pr-16" />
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
                                    roomTitles={roomTitles}

                                />
                            </div>
                            :
                            <p className="text-gray-400 font-bold text-2xl text-center py-8">Select Category</p>
                    }


                </div>
            </div>
        </div>

    )
}
export default Categories;