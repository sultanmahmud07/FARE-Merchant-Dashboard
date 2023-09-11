import React, { useState } from "react";
import "./style.css"
import { NavLink } from "react-router-dom";
import { AiOutlineSearch } from 'react-icons/ai';
import { RiDashboardFill } from 'react-icons/ri';
import { BsFillBookmarkCheckFill } from 'react-icons/bs';
import { TbTransformFilled } from 'react-icons/tb';
import { MdBedroomParent } from 'react-icons/md';
import { MdOutlineSettingsBrightness } from 'react-icons/md';
import { GiProgression } from 'react-icons/gi';
import { FaUsers } from 'react-icons/fa';
import { FaSlideshare } from 'react-icons/fa';
import { MdManageAccounts } from 'react-icons/md';
import { RiCustomerServiceFill } from 'react-icons/ri';
import { ImBlog } from 'react-icons/im';
import { FaFileInvoiceDollar } from 'react-icons/fa';
const SideNavBar = () => {
    const [searchTerm, setSearchTerm] = useState("")


    const dashboard = <RiDashboardFill />
    const booking = <BsFillBookmarkCheckFill />
    const transaction = <TbTransformFilled />
    const room = <MdBedroomParent />
    const company = <MdOutlineSettingsBrightness />
    const promotion = <GiProgression />
    const user = <FaUsers />
    const pertner = <FaSlideshare />
    const account = <MdManageAccounts />
    const support = <RiCustomerServiceFill />
    const blog = <ImBlog />
    const coupon = <FaFileInvoiceDollar />

    const [menus] = useState([
        {
            name: 'Dashboard',
            path: '/',
            icon: dashboard,
        },
        {
            name: 'Booking',
            path: '/booking',
            icon: booking,
        },
        {
            name: 'Transaction',
            path: '/transaction',
            icon: transaction,
        },
        {
            name: 'Room Listing',
            path: '/categories',
            icon: room,
        },
        {
            name: 'Property',
            path: '/company',
            icon: company
        },

        {
            name: 'Promosion',
            path: '/promotion',
            icon: promotion,
        },
        {
            name: 'Our Client',
            path: '/user',
            icon: user,
        },
        {
            name: 'Pertnership',
            path: '/pertner',
            icon: pertner,
        },
        {
            name: 'Coupon',
            path: '/coupon',
            icon: coupon,

        },
        {
            name: 'Blogs',
            path: '/blog',
            icon: blog,

        },
        {
            name: 'My Account',
            path: '/profile',
            icon: account,

        },
        {
            name: 'Suport Ticket',
            path: '/ticket',
            icon: support
        },

    ])


    return (
        <>

            <div className="navbar-section-main pb-8">
                <div className="navbar-search-section mt-2">
                    <form>
                        <input type={'text'} className={'input-search-box'} placeholder="Search" onChange={event => {
                            setSearchTerm(event.target.value)
                        }} />
                        <AiOutlineSearch className='top-search-icon-nav' />
                    </form>
                </div>

                <div className="nav-menu-section">
                    {menus.filter((menu => {
                        if (searchTerm == "") {
                            return menu
                        } else if (menu.name.toLowerCase().includes(searchTerm.toLowerCase())) {
                            return menu
                        }
                    })).map((menu, index) => (
                        <div key={index} onClick={() => handleMenuClick(menu.name)} className="nav-main-menu">
                            <NavLink to={menu.path}
                                className={'dashboard-item '}>
                                <p className={'flex items-center gap-3'}>
                                   <span className="manu_icon"> {menu.icon}</span>
                                    <span className="manu_title">{menu.name}</span>
                                </p>
                            </NavLink>

                        </div>
                    ))}
                </div>
            </div>

        </>
    );
};

export default SideNavBar;
