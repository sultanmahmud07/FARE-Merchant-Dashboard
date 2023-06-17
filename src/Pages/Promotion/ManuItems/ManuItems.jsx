import React, { useState } from 'react';

const MenuItems = ({ roomTitles }) => {
    const [activeMenu, setActiveMenu] = useState(roomTitles[0].title);

    const handleMenuClick = (title) => {
        setActiveMenu(title);

    };
    return (
        <div className="">
            <div className="bg-[#EDF2F9] shadow-md rounded-md pt-1 px-1">
                <ul className="grid grid-cols-1 md:grid-cols-3 rounded-md bg-[#F9FAFD]">
                    {roomTitles.map((menuItem) => (
                        <div
                            key={menuItem.title}
                            className={`p-3 w-full flex items-center justify-center font-semibold ${activeMenu === menuItem.title ? 'items_active' : ''}`}
                            onClick={() => handleMenuClick(menuItem.title)}
                       >
                            {menuItem.title}
                        </div>
                    ))}
                </ul>
                <div className={`p-5 bg-white `} >
                {roomTitles.map((menuItem) =>
                    activeMenu === menuItem.title ? (
                        <div key={menuItem.title}>

                           <div className="ffff">
                            <p>{menuItem.title}</p>
                           
                           </div>
                        </div>
                    ) : null
                )}
            </div>
            </div>
        </div>
    );
};

export default MenuItems;
