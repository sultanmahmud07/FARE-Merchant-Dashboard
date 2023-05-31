import React, { useState } from 'react';
import { GoDiffAdded } from 'react-icons/go';
import { CgRemoveR } from 'react-icons/cg';
import AddCategory from './AddCategory';
import ManageRoom from '../ManageRoom/ManageRoom';

const Menu = ({ roomTitles }) => {
    const [activeMenu, setActiveMenu] = useState(roomTitles[0].title);
    const [addHotel, setAddHotel] = useState(false);

    const handleMenuClick = (title) => {
        setActiveMenu(title);
        setAddHotel(false)
       
        
    };

    const hendleAddHotel = () => {
        setAddHotel(!addHotel)
        setActiveMenu('')
    }
    return (
        <div className="">
            <div className="bg-[#EDF2F9] pt-1">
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
                            addHotel ? <span onClick={hendleAddHotel} className="p-1 text-gray-400 font-semibold text-xl cursor-pointer rounded-md shadow-xl block ml-3"> <CgRemoveR /></span> : <span onClick={hendleAddHotel} className="p-1 text-gray-500  font-semibold text-xl cursor-pointer rounded-md shadow-xl block ml-3"> <GoDiffAdded /></span>
                        }
                    </li>

                </ul>
            </div>
            {/* Hotel details containts */}
            <div className={`p-5 bg-white ${addHotel ? "hidden" : "block"}`} >
                {roomTitles.map((menuItem) =>
                    activeMenu === menuItem.title ? (
                        <div key={menuItem.title}>

                           <div className="ffff">
                            {/* <p>{menuItem.title}</p> */}
                           <ManageRoom roomInfo={menuItem}></ManageRoom>
                           </div>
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
