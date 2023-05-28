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
                <ul className="flex items-center pt-1">
                    {roomTitles.map((menuItem) => (
                        <li
                            key={menuItem.title}
                            className={`p-3  text-black items  font-semibold ${activeMenu === menuItem.title ? 'items_active' : ''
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
                        <div className={` h-screen p-5  ${addHotel? "hidden" : "block"}`} key={menuItem.title}>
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
