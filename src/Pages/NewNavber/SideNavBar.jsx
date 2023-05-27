import React, { useState } from "react";
import "./style.css"
// import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
// import {faArrowRight, faBars, faChevronRight, faList, faSearch} from "@fortawesome/free-solid-svg-icons";
import logo from '../../assets/Logo/logo.png'
import { Link } from "react-router-dom";
import $ from 'jquery';
import { IoIosArrowDown } from 'react-icons/io';
import { IoMdMenu } from 'react-icons/io';
import { IoIosArrowRoundForward } from 'react-icons/io';
import { AiOutlineSearch } from 'react-icons/ai';

const SideNavBar = () => {

    const subMenuShowHandler = (id) => {


        let has_active_class = $('.menu-active')
        for (let j = 0; j <= has_active_class.length; j++) {
            $('.menu-active', [j]).removeClass('menu-active')
        }
        $('#' + id).children('.dashboard-item').children('.menu-icon-end').css('transform', 'rotate(90deg)')
        // $('#' + id).children('.nav-main-submenu').slideToggle('fast')
        let display_status = $('#' + id).css('display')
        if (display_status != 'none') {
            $('#' + id).addClass('menu-active')
            $('#' + id).children('.nav-main-submenu').slideDown('fast')
        } else {
            $('#' + id).children('.nav-main-submenu').slideUp('fast')
        }


        let element_id = id.split('_')
        let length = Object.keys(menus).length
        for (let i = 0; i < length; i++) {
            if (i != element_id[1]) {
                $('#mainMenu_' + i).children('.nav-main-submenu').slideUp('fast')

                let rotate = $('#mainMenu_' + i).children('.dashboard-item').children('.menu-icon-end').css('transform')
                if (rotate == 'matrix(6.12323e-17, 1, -1, 6.12323e-17, 0, 0)') {
                    $('#mainMenu_' + i).children('.dashboard-item').children('.menu-icon-end').css('transform', 'rotate(0deg)')
                }
            }
        }
    }

    const handleSubMenuClick = (id) => {
        // console.log('hello')
        let elements = $('.submenu-title')
        // console.log(elements)
        for (let i = 0; i < elements.length; i++) {
            $('.submenu-title', [i]).removeClass('submenu-active')
        }
        $('#' + id).addClass('submenu-active')
    }
    const [menus] = useState([
        {
            name: 'Dashboard',
            path: '/',
            icon: 'faSearch',
        },
        {
            name: 'Booking',
            path: '',
            icon: 'faSearch',
            subMenu: [
                {
                    name: 'My order',
                    path: '/booking',
                    icon: 'faSearch',
                },
                {
                    name: 'All order list',
                    path: '/booking',
                    icon: 'faSearch',
                },
            ]
        },
        {
            name: 'Categories',
            path: '',
            icon: 'faSearch',
            subMenu: [
                {
                    name: 'Category List',
                    path: '/categories',
                    icon: 'faSearch',
                },
                {
                    name: 'Add Category',
                    path: '/',
                    icon: 'faSearch',
                },
            ]
        },
        {
            name: 'Profile',
            path: '/profile',
            icon: 'faSearch',
        },
         {
            name: 'Page setup',
            path: '/',
            icon: 'faSearch',
            subMenu: [
                {
                    name: 'Banner Set',
                    path: '/page-setup',
                    icon: 'faSearch',
                },
                {
                    name: 'Slider Setup',
                    path: '/page-setup',
                    icon: 'faSearch',
                },
            ]
        },
        {
            name: 'Flash Deal',
            path: '/',
            icon: 'faSearch',
            subMenu: [
                {
                    name: 'Add Flash Deal ',
                    path: '/',
                    icon: 'faSearch',
                },
                {
                    name: 'Flash Deal List',
                    path: '/',
                    icon: 'faSearch',
                },
            ]
        },
        {
            name: 'Coupon',
            path: '/order',
            icon: 'faSearch',
            subMenu: [
                {
                    name: 'Add Coupon',
                    path: '/',
                    icon: 'faSearch',
                },
                {
                    name: 'Coupon List',
                    path: '/',
                    icon: 'faSearch',
                },
            ]
        },
        {
            name: 'Ticket',
            path: '/',
            icon: 'faSearch',
        },
        {
            name: 'Settings',
            path: '/',
            icon: 'faSearch',
        },

        {
            name: 'Announcement',
            path: '/order',
            icon: 'faSearch',
            subMenu: [
                {
                    name: 'Add Announcement',
                    path: '/',
                    icon: 'faSearch',
                },
                {
                    name: 'Announcement List',
                    path: '/',
                    icon: 'faSearch',
                },
            ]
        },

        {
            name: 'Blog',
            path: '/',
            icon: 'faSearch',
        },

        {
            name: 'Chat',
            path: '/live-chat',
            icon: 'faSearch',
        },

        {
            name: 'Advertisement',
            path: '/',
            icon: 'faSearch',
        },

        {
            name: 'Campaigns',
            path: '/order',
            icon: 'faSearch',
            subMenu: [
                {
                    name: 'Email',
                    path: '/',
                    icon: 'faSearch',
                },
                {
                    name: 'SMS',
                    path: '/',
                    icon: 'faSearch',
                },
            ]
        },
        {
            name: 'Review',
            path: '/',
            icon: 'faSearch',
        },
        {
            name: 'Slider Setup',
            path: '/slider-setup',
            icon: 'faSearch',
        },
        {
            name: 'Banner Setup',
            path: '/banner-setup',
            icon: 'faSearch',
        },

    ])

    // const handleMainMenuClick = () =>{
    //     return menu.subMenu !=undefined && Object.keys(menu.subMenu).length > 0 ?  false:  true
    // }
    const [searchTerm, setSearchTerm] = useState("")
    return (
        <>

            <div className="navbar-section-main pb-8">
                <div className="navbar-top-icon">
                    {/* <img src={logo} className={'img-fluid rounded-logo'} alt="logo"/> */}
                </div>
                <div className="navbar-search-section mt-2">
                    <form>
                        <input type={'text'} className={'input-search-box'} placeholder="Search" onChange={event => {
                            setSearchTerm(event.target.value)
                        }} />
                        <AiOutlineSearch className='top-search-icon-nav'/>
                        {/* <FontAwesomeIcon icon={faSearch} className={'top-search-icon-nav'}/> */}
                    </form>
                </div>

                <div className="nav-menu-section">
                    {menus.filter((menu => {
                        if (searchTerm == "") {
                            return menu
                        } else if (menu.name.toLowerCase().includes(searchTerm.toLowerCase())) {
                            return menu
                        }
                        // else if (menu.subMenu.name.toLowerCase().includes(searchTerm.toLowerCase())) {
                        //     return menu
                        // }
                    })).map((menu, index) => (
                        <div className="nav-main-menu" id={`mainMenu_${index}`}
                            onClick={() => subMenuShowHandler(`mainMenu_${index}`)} key={index}>
                            <Link to={menu.path}
                                onClick={menu.subMenu != undefined && Object.keys(menu.subMenu).length > 0 ? (event) => event.preventDefault() : null}
                                className={'dashboard-item'}>
                                <div className="flex items-center gap-3">
                                    {/* <FontAwesomeIcon icon={faBars} className={'me-2'}/> */}
                                    <IoMdMenu/>
                                    {menu.name}
                                </div>
                                {menu.subMenu != undefined ?
                                    <span className="menu-icon-end"><IoIosArrowDown /></span> : null
                                }
                            </Link>
                            {menu.subMenu != undefined ?
                                <div className="nav-main-submenu" style={{ display: 'none' }}>

                                    {menu.subMenu.map((submenu, subIndex) => (
                                        <Link to={submenu.path} className={'submenu-title'}
                                            onClick={() => handleSubMenuClick('submenu_title_' + subIndex + index)}
                                            id={'submenu_title_' + subIndex + index} key={subIndex}>
                                            <div className="submenu">
                                            <IoIosArrowRoundForward />

                                                {submenu.name}
                                            </div>
                                        </Link>
                                    ))}

                                </div> : null
                            }
                        </div>
                    ))}
                </div>
            </div>

        </>
    );
};

export default SideNavBar;
