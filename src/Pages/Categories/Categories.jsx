import { useState } from "react";
import { IoIosAddCircleOutline } from 'react-icons/io';
import { BsHouseAdd } from 'react-icons/bs';
import AddCategory from "./AddCategory";
import Menu from "./Manu";
import { toast } from "react-hot-toast";

const Categories = () => {
    const [category, setCategory] = useState("");
    const [activeMenu, setActiveMenu] = useState('');
    const [addClick, setAddClick] = useState(false);
    const [CategiryBtnActive, setCategiryBtnActive] = useState(true);
    const [addHotel, setAddHotel] = useState(false);
    const categories = [
        {
            "id": 1,
            "name": "Luxury",
            "description": "High-end and luxurious accommodations",
            "image": "luxury.jpg"
        },
        {
            "id": 2,
            "name": "Budget",
            "description": "Affordable and economical accommodations",
            "image": "budget.jpg"
        },
        {
            "id": 3,
            "name": "Resort",
            "description": "Relaxing and leisure-oriented accommodations",
            "image": "resort.jpg"
        },
    ]

    const roomTitles = [
        {
            title: 'Suite with pool',
            content: 'This is the content for the Home menu item.',
        },
        {
            title: 'King Suite',
            content: 'This is the content for the About menu item.',
        },
        {
            title: 'Farm stay',
            content: 'This is the content for the Services menu item.',
        },
        {
            title: 'Farm stay with belconi',
            content: 'This is the content for the Services menu item.',
        },
        {
            title: 'Boutique hotel',
            content: 'This is the content for the Contact menu item.',
        },
    ];


    const handleAddCategories = (event) => {
        event.preventDefault();
        toast.success("Your Categories add success!")
        setCategiryBtnActive(true)

    }
    const handleCategoryBtnActive = () => {
        setCategiryBtnActive(false)
    }
    const hendleCategory = () => {
        setAddClick(true)
    }

    const handleAddCategoryState = (event) => {
        setCategory(event.target.value)
    }
    // const handleAddFacility = (event) => {
    //     event.preventDefault();
    //     toast.success("Your Categories add success!")
    //     // console.log(addFacility)
    // }


    // console.log(activeMenu)
    const hendleAddHotel = () => {
        setAddHotel(!addHotel)
    }
    const handleMenuClick = (name) => {
        setActiveMenu(name);
    };
    return (
        <div>
            <h1 className="my-3 text-gray-600 font-bold text-2xl">Create Your Hotel Categories</h1>
            <div className="rounded-xl shadow-md ">
                <div className="flex gap-3 items-center bg-white  border_radian ">

                    <div onClick={hendleCategory} className="flex items-center gap-3 mt-2">
                        {
                            categories.map((category, i) => {
                                return (
                                    <div key={category.id}>
                                        <h3 onClick={() => handleMenuClick(category.name)} className={`h-12 flex items-center font-bold px-2 category_items ${activeMenu === category.name ? "category_items_active" : ""}`}>{category.id}. {category.name}</h3>

                                    </div>
                                )
                            })
                        }

                        {
                            CategiryBtnActive ?
                                <label onClick={handleCategoryBtnActive} htmlFor="my-modal-3" className="p-1 bg-cyan-200 text-gray-600 font-semibold text-2xl cursor-pointer rounded-md shadow-xl block ml-3 "><IoIosAddCircleOutline /></label>
                                :
                                <div className="relative">
                                    <input required onChange={handleAddCategoryState} name="facility" type="text" placeholder="create a new category" className="input input-xs input-bordered outline-none f_input w-full pr-16" />
                                    <button onClick={handleAddCategories} className=" bg-cyan-300 text-gray-500 font-bold input-xs absolute top-0 right-0 f_btn rounded-l-none cursor-pointer">Create</button>
                                </div>
                        }


                    </div>
                </div>
                <div className="">
                    {
                        addClick ?
                            <div onClick={hendleAddHotel}>
                                <Menu roomTitles={roomTitles} />
                            </div>
                            :
                            <p className="text-gray-400 font-bold text-2xl text-center pt-8">Select Category</p>
                    }


                </div>
            </div>
        </div>

    )
}
export default Categories;