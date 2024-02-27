import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import Loader from '../../Shared/Loader/Loader';
import BASEURL from '../../../../Constants';
import example from "../../../assets/accessibility/policy.png"

const PropertyNewPolicy = () => {
    const hotelId = localStorage.getItem("hotelId");

    //=====================================================
    // <<<<<<<<< This code for policy Data Recived >>>>>>>>>>
    //=====================================================
    const { data: hotelPolicy = [], refetch, isLoading } = useQuery({
        queryKey: ['hotelPolicy'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/policy/${hotelId}`,
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: localStorage.getItem("token")
                    }
                }
            )
            return response.data;
        }
    })
    //=====================================================
    //    <<<<< This code for new polity add >>>>>
    //=====================================================
    const handleAddHotelPolicy = async (event) => {
        event.preventDefault();
        const form = event.target;
        const checkIn = form.check_in.value;
        const checkOut = form.check_out.value;
        const visitors = form.visitors.value;
        const children = form.children.value;
        const pets = form.pets.value;
        const paymentMathod = form.payment_mathod.value;

        const data = {
            hotel: hotelId,
            checkIn,
            checkOut,
            visitors,
            children,
            pets,
            paymentMathod,
        }
        if (hotelPolicy?.data[0]?.checkIn) {
            try {
                const response = await axios.patch(`${BASEURL}/partner/policy/${hotelPolicy?.data[0]?._id}`, data, {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                });
                refetch()
                form.reset("")
                toast.success(`${response.data.message}`)
                console.log(response);
                // return response;
            } catch (error) {
                console.log(error);
                console.log(error.response.data);
                toast.error(`${error.response.data.message}`)
                throw new Error(error.response.data.message);
            }
        } else {
            try {
                const response = await axios.post(`${BASEURL}/partner/policy`, data, {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                });
                refetch()
                form.reset("")
                toast.success(`${response.data.message}`)
                console.log(response);
                // return response;
            } catch (error) {
                console.log(error);
                console.log(error.response.data);
                toast.error(`${error.response.data.message}`)
                throw new Error(error.response.data.message);
            }
        }
    }

    if (isLoading) {
        return <Loader></Loader>
    }

    // console.log(hotelPolicy.data[0])
    // const { checkIn, checkOut, visitors, children, pets, paymentMathod, } = hotelPolicy?.data[0]
    return (
        <div className=' mt-1 lg:pb-20'>
            <form onSubmit={handleAddHotelPolicy} className="form bg-white w-full shadow-md rounded-md p-5">
                <h3 className='font-semibold text-xl my-5'>Hotel/ Property Policies</h3>
                <div className="w-full grid grid-cols-2 gap-6">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md capitalize font-bold">Check-IN</span>
                        </label>
                        <textarea name='check_in' defaultValue={hotelPolicy?.data[0]?.checkIn} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write policy"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md capitalize font-bold">Check-out</span>
                        </label>
                        <textarea name='check_out' defaultValue={hotelPolicy?.data[0]?.checkOut} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write policy"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md capitalize font-bold">Visitors</span>
                        </label>
                        <textarea name='visitors' defaultValue={hotelPolicy?.data[0]?.visitors} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write policy"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md capitalize font-bold">Children & Extra Bed</span>
                        </label>
                        <textarea name='children' defaultValue={hotelPolicy?.data[0]?.children} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write policy"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md capitalize font-bold">Pets</span>
                        </label>
                        <textarea name='pets' defaultValue={hotelPolicy?.data[0]?.pets} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write policy"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md capitalize font-bold">Property payment types <span className='text-sm font-normal'>(Bkash, Nagad, DB, Ex.)</span></span>
                        </label>
                        <textarea name='payment_mathod' defaultValue={hotelPolicy?.data[0]?.paymentMathod} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write policy"></textarea>
                        {/* <div className="grid grid-cols-5 gap-4">
                          {
                            paymentMathod.map((mathod, index) => {
                                return(
                                    <label key={index} className="label justify-start gap-3 cursor-pointer ">
                                    <span className="label-text">{mathod.mathod}</span>
                                    <input type="checkbox" name={mathod.name} defaultChecked className="checkbox checkbox-primary" />
                                </label>
                                )
                            })
                          }
                        </div> */}
                    </div>
                    <div className="flex flex-col gap-2 mt-2 items-center justify-center">
                        {/* <input type="submit" value="add" className='company_inf_add_btn bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2]  w-full py-2 uppercase' /> */}
                    </div>
                    <div className="flex flex-col gap-2 mt-2 items-center justify-center">
                        <input type="submit" value="Save" className='company_inf_add_btn bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2]  w-full py-2 uppercase' />
                    </div>
                </div>
            </form>
            <div>
                <h3 className='font-semibold text-xl mt-5'>Example UI</h3>
                <img className='w-full' src={example} alt="" />
            </div>
        </div>
    )
}

export default PropertyNewPolicy