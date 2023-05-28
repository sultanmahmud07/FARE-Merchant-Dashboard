import React, { useState } from 'react';
import { GoDiffAdded } from 'react-icons/go';
import { CgRemoveR } from 'react-icons/cg';
import AddCategory from './AddCategory';

const Menu = ({ roomTitles }) => {
    const [activeMenu, setActiveMenu] = useState(roomTitles[0].title);
    const [addHotel, setAddHotel] = useState(false);

    const handleMenuClick = (title) => {
        setActiveMenu(title);
    };

    const hendleAddHotel = () => {
        setAddHotel(!addHotel)
    }
    return (
        <div className="">
            <div className="bg-green-50">
                <ul className="flex items-center ">
                    {roomTitles.map((menuItem) => (
                        <li
                            key={menuItem.title}
                            className={`p-3  items  font-semibold ${activeMenu === menuItem.title ? 'items_active' : ''
                                }`}
                            onClick={() => handleMenuClick(menuItem.title)}
                        >
                            {menuItem.title}

                        </li>
                    ))}
                    <li>
                        {
                            addHotel ? <span onClick={hendleAddHotel} className="p-1 text-gray-500 bg-cyan-200 font-semibold text-xl cursor-pointer rounded-md shadow-xl block ml-3"> <CgRemoveR /></span> : <span onClick={hendleAddHotel} className="p-1 text-gray-500 bg-cyan-200 font-semibold text-xl cursor-pointer rounded-md shadow-xl block ml-3"> <GoDiffAdded /></span>
                        }
                    </li>

                </ul>
            </div>
            {/* Hotel details containts */}
            <div className="bg-white">
                {roomTitles.map((menuItem) =>
                    activeMenu === menuItem.title ? (
                        <div className={` h-screen p-5  ${addHotel ? "hidden" : "block"}`} key={menuItem.title}>
                            <h2 className="text-xl font-bold py-9 text-center ">{menuItem.title} Content</h2>
                            <p className='text-center'>{menuItem.content}</p>
                        </div>
                    ) : null
                )}
            </div>
            {
                addHotel ? <AddCategory></AddCategory> : <></>
            }
        </div>
    );
};

export default Menu;
