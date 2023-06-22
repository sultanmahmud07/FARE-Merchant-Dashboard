// import { Outlet } from "react-router-dom";
import { Link, Outlet } from "react-router-dom";
import Navber from "../../Pages/Navber/Navber";
import SideNavBar from "../../Pages/NewNavber/SideNavBar";
import { useState } from "react";
const BookingLayout = () => {
    const [activeMenu, setActiveMenu] = useState('Pending');
    const bookingData = [
        {
            title: 'Pending',
            route: "/pending",
            content: 'This is the content for the About menu item.',
        },
        {
            title: 'Complete',
            route: "/complete",
            content: 'This is the content for the Contact menu item.',
        },
        {
            title: 'Cencle',
            route: "/cencle",
            content: 'This is the content for the Services menu item.',
        },
        {
            title: 'All',
            route: "/",
            content: 'This is the content for the Home menu item.',
        },
    ];
    const handleMenuClick = (name) => {
        setActiveMenu(name);
    };
    return (
        <div className="dashboard_bg ">
            <Navber></Navber>
            <div className="flex justify-between  gap-2 w-11/12 mx-auto pt-16">
                <div className="dash_b_left_bg">
                    {/* <LeftManu></LeftManu> */}
                    <SideNavBar></SideNavBar>
                </div>
                <div className="dash_b_right_bg" > 
                    <div className="grid grid-cols-6 bg-white px-5 py-2 rounded-md">
                        <div className="col-span-4 flex items-center gap-4 md:gap-9">
                            <h2 className="text-gray-600 text-xl font-bold">Manage Booking</h2>
                            <div className="relative h-[24px]">
                                <input type="text" placeholder="Search booking data" className="input p-3 shadow input-xs w-full pr-16" />
                            </div>
                        </div>
                        <div className="flex items-center justify-between gap-1 col-span-2 shadow-lg">
                            {
                                bookingData.map((category, i) => {
                                    return (
                                        <div className="w-full" key={i}>
                                            <Link to={`/booking${category.route}`}><h2 onClick={() => handleMenuClick(category.title)} className={`h-8 w-full p-2 text-[15px] text-gray-600  flex items-center justify-center font-semibold  ${activeMenu === category.title ? "category_items_active" : ""}`}> {category.title}</h2></Link>
                                            {/* <h2 onClick={() => handleMenuClick(category.title)} className={`h-12 flex items-center font-bold px-2 category_items ${activeMenu === category.title ? "category_items_active" : ""}`}> {category.title}</h2> */}

                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                    <Outlet></Outlet>
                </div>
            </div>
        </div>
    )
}
export default BookingLayout;