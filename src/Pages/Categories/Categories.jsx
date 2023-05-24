import { useState } from "react";
import { IoIosAddCircleOutline } from 'react-icons/io';
import { BsHouseAdd } from 'react-icons/bs';
import AddCategory from "./AddCategory";
import Menu from "./Manu";

const Categories = () => {
    const [category, setCategory] = useState("");
    const [activeMenu, setActiveMenu] = useState('');
    const [addClick, setAddClick] = useState(false);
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
            title: 'Suite',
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
            title: 'Boutique hotel',
            content: 'This is the content for the Contact menu item.',
        },
    ];
    const handleMenuClick = (name) => {
        setActiveMenu(name);
    };

    const handleAddCategories = (event) => {
        event.preventDefault()
        const from = event.target;
        const category = from.category.value;
        setCategory(category)

    }

    const hendleCategory = () => {
        setAddClick(true)
    }
    const hendleAddHotel = () => {
        setAddHotel(!addHotel)
    }
    // console.log(activeMenu)
    return (
        <div>
            <h1 className="my-3 text-black font-bold text-2xl">Create Your Hotel Categories</h1>
            <div className="flex gap-3 items-center bg-white rounded-md shadow-lg">
                <div>
                    <label htmlFor="my-modal-3" className="btn w-16 h-16  text-5xl "><IoIosAddCircleOutline /></label>
                </div>
                <div onClick={hendleCategory} className="flex items-center gap-3">
                    {
                        categories.map(category => <div
                            className={`btn  btn-sm  ${activeMenu === category.name ? "btn btn-info" : "btn-outline btn-info"}`}
                            key={category.id}
                            onClick={() => handleMenuClick(category.name)}
                        >
                            {category.id} {category.name}</div>)
                    }
                </div>
            </div>

            <div className="mt-2">
                {
                    addClick ?
                        <div onClick={hendleAddHotel}>
                            <Menu roomTitles={roomTitles} />
                        </div>
                        :
                        <p className="text-gray-400 font-bold text-2xl text-center pt-8">Select Category</p>
                }


            </div>
            {/* Put this part before </body> tag */}
            <input type="checkbox" id="my-modal-3" className="modal-toggle" />
            <div className="modal items-start">

                <div className=" bg-white p-6 mt-16 w-1/2 relative">
                    <label htmlFor="my-modal-3" className="btn btn-sm btn-circle absolute right-2 top-2">✕</label>
                    <h3 className="text-lg font-bold">Add a new categorie room</h3>
                    <form onSubmit={handleAddCategories}>
                        <div>
                            <p>Category Name</p>
                            <input name="category" type="text" required placeholder="Type here" className="input input-bordered input-info w-full " />
                        </div>
                        <div className="flex justify-end w-full mt-8"><input type="submit" value="Add Now" className="btn btn- w-full" /></div>
                    </form>
                </div>
            </div>
        </div>

    )
}
export default Categories;