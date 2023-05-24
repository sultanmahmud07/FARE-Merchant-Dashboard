import { Link } from "react-router-dom";
import cover from "../../assets/profile/user-profile-cover-img.jpg"
import { FcGoogle } from 'react-icons/fc';
import ProfileInfo from "./ProfileDec/ProfileInfo";
const Profile = () => {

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
          <div className="profile_pic">
            <div className="avatar-group -space-x-6 ">
              <div className="avatar shadow">
                <div className="w-36">
                  <img className="" src="https://prium.github.io/falcon/v3.16.0/assets/img/team/2.jpg" alt="" />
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
                <button className="btn btn-outline  btn-info btn-sm">Following</button>
                <button className="btn btn-outline btn-info btn-sm">Massage</button>
              </span>
            </div>
            <div className="md:col-span-2 px-5">
              <ul>
                <li className="flex gap-2 items-center"><span className="text-3xl"><FcGoogle /></span><Link className="text-sm font-bold ">Google</Link></li>
                <li className="flex gap-2 items-center"><span className="text-3xl"><FcGoogle /></span><Link className="text-sm font-bold ">Google</Link></li>
                <li className="flex gap-2 items-center"><span className="text-3xl"><FcGoogle /></span><Link className="text-sm font-bold ">Google</Link></li>
                <li className="flex gap-2 items-center"><span className="text-3xl"><FcGoogle /></span><Link className="text-sm font-bold ">Google</Link></li>

              </ul>
            </div>
          </div>
        </div>
      </div>
      <ProfileInfo></ProfileInfo>
    </div>
  )
}
export default Profile; 