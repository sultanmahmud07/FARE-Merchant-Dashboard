import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { AiOutlineEye } from 'react-icons/ai';
import { AiOutlineEyeInvisible } from 'react-icons/ai';
import { toast } from 'react-toastify';
import axios from 'axios';
import { AuthContext } from '../../../context/AuthProvider';
import BASEURL from '../../../../Constants';
// import BASEURL from '../../../../Constants';

const SignIn = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [loginLoading, setLoginLoading] = useState(false);
    const [error, setError] = useState('')
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { setLoading } = useContext(AuthContext)
    const navigate = useNavigate();

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const handleSignIn = async (data) => {
        setLoginLoading(true)
        setLoading(false)
        const pertnerData = {
            email: data.email,
           password: data.password,

        }
        // console.log(pertnerData);
        try {
            const response = await axios.post(`${BASEURL}/partner/login`, pertnerData);
            toast.success(`${response.data.message}`, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            console.log(response.data.data)
            const token = response?.data?.data?.accessToken
            const id = response?.data?.data?.authorInfo?.id
            const name = response?.data?.data?.authorInfo?.name
            const hotel_new_id = response?.data?.data?.hotelId
            const hotelId = response?.data?.data?.authorInfo?.hotel_id
            // const hotelSlag = response?.data?.data?.authorInfo?.hotel_slag

            if (response?.data?.data?.accessToken) {
                localStorage.setItem('user_id', id)
                localStorage.setItem('name', name)
                localStorage.setItem('token', token)
                localStorage.setItem('hotel_g_id', hotel_new_id)
                localStorage.setItem('hotelId', hotelId)
                // localStorage.setItem('hotel_slag', hotelSlag)
                // setToken(data.accessToken);
                //   window.location.reload();
                navigate('/')

            }
            // navigate('/')
            setLoginLoading(false)
            return response.data;
        }
        catch (error) {
            toast.error(`${error?.response?.data?.message}`, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });

            console.log(error?.response?.data)
            setLoginLoading(false)
            throw new Error(error?.response?.data?.message);
        }


    }


    // useEffect(() => {
    //     handleSignIn()
    // },[])
    return (
        <div className='h-screen flex justify-center items-center'>
            <div className="card flex-shrink-0 w-full max-w-sm shadow-2xl bg-white text-gray-600">
                <div className="card-body t">
                    <div>
                        <h3 className='text-2xl font-bold text-gray-600 text-center'>Sign In</h3>
                    </div>

                    <form onSubmit={handleSubmit(handleSignIn)}>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold">Email</span>
                            </label>
                            <input type="email" {...register("email", { required: true })} className="input input-bordered" />
                            {errors.email && <span className='text-red-700'>Please provited your email</span>}
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold">Password</span>
                            </label>
                            <div className="relative">
                                <input className="input input-bordered  w-full" type={showPassword ? 'text' : 'password'} {...register("password", { required: true })} />
                                <button
                                    type="button"
                                    onClick={togglePasswordVisibility}
                                    className="focus:outline-none absolute right-4 top-4 "
                                >
                                    {
                                        showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />
                                    }
                                </button>
                            </div>
                            {errors.password && <span className='text-red-700'>{errors.password.message}</span>}
                            <label className="label">
                                <span className="label-text font-semibold text-red-700">{error}</span>
                            </label>
                        </div>
                        <div className='text-sm'>
                            <span><Link to='/forget-password' className='text-[#346FB7] font-semibold'>Forget Password</Link></span>
                        </div>
                        <div className="form-control mt-6">
                            <input  type="submit" className="btn btn-sm border-none bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2] transition text-white" value={loginLoading ? "Loading.." : "Sign In"} />
                        </div>
                    </form>
                    <div>
                        {/* <div className='text-center p-1 text-sm'>
                            <span>Don't have an Account?</span> <span><Link to='/sign-up' className='text-[#346FB7] font-semibold'>Sign Up</Link></span>
                        </div> */}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SignIn