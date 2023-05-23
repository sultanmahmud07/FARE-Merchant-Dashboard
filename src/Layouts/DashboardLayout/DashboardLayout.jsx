// import LeftManu from "@/Components/Dashboard/LeftManu";
// import Navber from "@/Components/Navber";
// import Link from "next/link";
import { Outlet } from "react-router-dom";
import Navber from "../../Pages/Navber/Navber";
import LeftManu from "./LeftManu";

const DashboardLayout = ({ children }) => {
    return (
        <div className="dashboard_bg ">
            <Navber></Navber>
            <div className="flex justify-between  gap-8 w-11/12 mx-auto ">
                <div className="dash_b_left_bg">
                   <LeftManu></LeftManu>
                </div>
                <div className="dash_b_right_bg" >
                    <Outlet></Outlet>
                </div>
            </div>
        </div>
    )
}
export default DashboardLayout;