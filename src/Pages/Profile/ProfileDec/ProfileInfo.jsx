import { useState } from "react";
import { Link } from "react-router-dom";

const ProfileInfo = () => {
    const [isForget, setIsForget] = useState(false)
    const [isPassChange, setIsPassChange] = useState(false)
    const handleForgetState = () => {
        setIsForget(!isForget)
        setIsPassChange(false)
    }
    const handlePassChangeState = () => {
        setIsPassChange(!isPassChange)
        setIsForget(false)
    }

    const handleChangePassword = (event) => {
        event.preventDefault()
        const oldPass = event.target.old_pass.value;
        const newPass = event.target.new_pass.value;
        const data = {
            oldPass,
            newPass
        }
        console.log(data)

        event.target.reset("")
    }
    const handleForgetPassword = (event) => {
        event.preventDefault()
        const email = event.target.email.value;
        event.target.reset("")
        console.log(email)
    }
    return (
        <div className="">
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mt-4">
                <div className="left_site md:col-span-4">
                    <div className="bg-white rounded-xl">
                        <h5 className="add_h_d_heater font-bold bg-[#F9FAFD] py-3 p-5  text-lg">Intro</h5>
                        <div className=" p-5">
                            <p className="text-justify">Dedicated, passionate, and accomplished Full Stack Developer with 9+ years of progressive experience working as an Independent Contractor for Google and developing and growing my educational social network that helps others learn programming, web design, game development, networking. I’ve acquired a wide depth of knowledge and expertise in using my technical skills in programming, computer science, software development, and mobile app development to developing solutions to help organizations increase productivity, and accelerate business performance. It’s great that we live in an age where we can share so much with technology but I’m but I’m ready for the next phase of my career, with a healthy balance between the virtual world and a workplace where I help others face-to-face. There’s always something new to learn, especially in IT-related fields. People like working with me because I can explain technology to everyone, from staff to executives who need me to tie together the details and the big picture. I can also implement the technologies that successful projects need.</p>

                        </div>

                    </div>
                </div>
                <div className="rignt_site md:col-span-2">
                    <div className="bg-white rounded-xl">
                        <h5 className="add_h_d_heater font-bold bg-[#F9FAFD] py-3 p-5  text-lg">Manage Password</h5>
                        <div className="py-8 p-5">
                            <h2 onClick={handlePassChangeState} className={`text-blue-500 font-semibold hover:text-blue-700 cursor-pointer ${isPassChange && "text-blue-800"}`}>Change Password</h2>
                            {
                                isPassChange &&
                                <form className="shadow-lg mb-4 p-3" onSubmit={handleChangePassword}>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text text-xs">Old Password</span>
                                        </label>
                                        <div className="relative">
                                            <input required name="old_pass" type="text" placeholder="Old pass" className="input input-sm input-bordered w-full pr-16" />
                                          
                                        </div>
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text text-xs">New Password</span>
                                        </label>
                                        <div className="relative">
                                            <input required name="new_pass" type="text" placeholder="set new pass" className="input input-sm input-bordered w-full pr-16" />

                                            
                                        </div>
                                        <div className="w-full my-2">
                                        <input type="submit" value="send" className="btn btn-info btn-sm text-sm text-white w-full rounded-r-none  rounded-l-none" />
                                        </div>
                                    </div>
                                </form>
                            }
                            <h2 onClick={handleForgetState} className={`text-blue-500 font-semibold hover:text-blue-700 cursor-pointer ${isForget && "text-blue-800"}`}>Forget Password</h2>
                            {
                                isForget &&
                                <form onSubmit={handleForgetPassword}>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Enter your email address</span>
                                        </label>
                                        <div className="relative">
                                            <input name="email" type="email" placeholder="username@site.com" className="input input-sm input-bordered w-full pr-16" />
                                            {/* <button className="btn btn-primary absolute top-0 right-0 rounded-l-none">Subscribe</button> */}
                                            <input type="submit" value="send" className="btn btn-info absolute top-0 btn-sm h-full right-0 rounded-l-none" />
                                        </div>
                                    </div>
                                </form>
                            }
                        </div>

                    </div>
                    <div className="bg-white mt-4 rounded-xl">
                        <h5 className="add_h_d_heater font-bold bg-[#F9FAFD] py-3 p-5  text-lg">Education</h5>
                        <div className="py-16 p-5">
                            right site
                        </div>

                    </div>

                </div>
            </div>
            <div className="bg-white mt-4 rounded-xl">
                <div className="flex justify-between items-center add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-5">
                    <h5 className="  text-lg">Clients (3200)</h5>
                    <Link to="/" className=" hover:text-blue-500">All Clients</Link>
                </div>
                <div className="py-16 p-5">
                    client card
                </div>

            </div>
        </div>
    )
}
export default ProfileInfo;