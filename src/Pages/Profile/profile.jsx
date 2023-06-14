import { Link } from "react-router-dom";
import cover from "../../assets/profile/user-profile-cover-img.jpg"
import { FcGoogle } from 'react-icons/fc';
import ProfileInfo from "./ProfileDec/ProfileInfo";
import { useState } from "react";
import ProfileDataForm from "./ProfileForm/ProfileDataForm";
import { LuEdit } from 'react-icons/lu';
import ProfileImg from "../../assets/profile/merchent-profile.png"
const Profile = () => {
  const [update, setUpdate] = useState(true)
 const hendleEdit = () => {
  setUpdate(false)
 } 
 const hendleUpdate = () => {
  setUpdate(true)
 } 
  return (
    <div className="">
      <div className="bg-white rounded-xl mt-3">
        <div className="profile_cover_img relative" style={{
          backgroundImage: `url(${cover})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          width: '100%',
          height: "27vh"
        }}>
          {/* cover img div  */}
          <div className="profile_pic relative">
          <div className="text-2xl text-white absolute  profile_pic_edit_box"> <LuEdit></LuEdit></div>
            <div className="avatar-group -space-x-6 ">
              <div className="avatar shadow">
                <div className="w-36">
                  <img className="bg-white" src={ProfileImg} alt="profile-img" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-5">

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 pt-14">
            <div className="md:col-span-4">
              <h2 className="text-xl font-bold ">Anthony Hopkins</h2>
              <p className="font-semibold">Senior Software Engineer at Innovative IT</p>
              <span className="text-sm text-gray-500">New York, USA</span>
              <span className="w-full  flex items-center gap-5 mt-2">
               
                
              </span>
            </div>
            <div className="md:col-span-2 px-5 relative">
              {/* <ul>
                <li className="flex gap-2 items-center"><span className="text-3xl"><FcGoogle /></span><Link className="text-sm font-bold ">Google</Link></li>
                <li className="flex gap-2 items-center"><span className="text-3xl"><FcGoogle /></span><Link className="text-sm font-bold ">Google</Link></li>
                <li className="flex gap-2 items-center"><span className="text-3xl"><FcGoogle /></span><Link className="text-sm font-bold ">Google</Link></li>
                <li className="flex gap-2 items-center"><span className="text-3xl"><FcGoogle /></span><Link className="text-sm font-bold ">Google</Link></li>

              </ul> */}
              
              <span className="absolute top-[-50px] right-8">{
                  update && <button onClick={hendleEdit} className="btn btn-outline btn-info btn-sm"><LuEdit/></button> 
                }</span>
              <p className="text-gray-600 "><span className="font-semibold">Phone:</span>  01889827617</p>
              <p className="text-gray-600 "><span className="font-semibold">Email:</span> shimul@ithostweb.com</p>
            </div>
          </div>
        </div>
      </div>
      {
        update ? <ProfileInfo></ProfileInfo> : <ProfileDataForm setUpdate={setUpdate}></ProfileDataForm>
      }
    </div>
  )
}
export default Profile; 