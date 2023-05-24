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
            <div className="bg-gray-200 text-white py-2 ">
                <ul className="flex items-center">
                    {roomTitles.map((menuItem) => (
                        <li
                            key={menuItem.title}
                            className={`p-3 cursor-pointer text-black font-bold ${activeMenu === menuItem.title ? 'font-bold bg-blue-500 text-white' : ''
                                }`}
                            onClick={() => handleMenuClick(menuItem.title)}
                        >
                            {menuItem.title}

                        </li>
                    ))}
                    {
                        addHotel ? <span onClick={hendleAddHotel} className="p-2 font-semibold text-3xl cursor-pointer text-white h-12 w-12 rounded-md shadow-xl bg-blue-500 block ml-3"> <CgRemoveR /></span> : <span onClick={hendleAddHotel} className="p-2 font-semibold text-3xl cursor-pointer text-white h-12 w-12 rounded-md shadow-xl bg-blue-500 block ml-3"> <GoDiffAdded /></span>
                    }
                    
                </ul>
            </div>
            {/* Hotel details containts */}
            <div className="bg-white">
                {roomTitles.map((menuItem) =>
                    activeMenu === menuItem.title ? (
                        <div className={` ${addHotel? "hidden" : "block"}`} key={menuItem.title}>
                            <h2 className="text-xl font-bold">{menuItem.title} Content</h2>
                            <p>{menuItem.content}</p>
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
