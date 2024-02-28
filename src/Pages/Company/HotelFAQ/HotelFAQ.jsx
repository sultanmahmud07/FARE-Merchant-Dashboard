import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import Loader from '../../Shared/Loader/Loader';
import BASEURL from '../../../../Constants';
import example from "../../../assets/accessibility/policy.png"

const HotelFAQ = () => {
    const hotelId = localStorage.getItem("hotelId");

    //=====================================================
    // <<<<<<<<< This code for policy Data Recived >>>>>>>>>>
    //=====================================================
    const { data: hotelFaqs = [], refetch, isLoading } = useQuery({
        queryKey: ['hotelFaqs'],
        queryFn: async () => {
            const response = await axios.get(`${BASEURL}/partner/faqs/${hotelId}`,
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
    const handleAddHotelFaqs = async (event) => {
        event.preventDefault();
        const form = event.target;
        const answer_1 = form.ans1.value;
        const answer_2 = form.ans2.value;
        const answer_3 = form.ans3.value;
        const answer_4 = form.ans4.value;
        const answer_5 = form.ans5.value;
        const answer_6 = form.ans6.value;
        const answer_7 = form.ans7.value;
        const answer_8 = form.ans8.value;
        const answer_9 = form.ans9.value;
        const answer_10 = form.ans10.value;


        const data = {
            hotel: hotelId,
            answer_1,
            answer_2,
            answer_3,
            answer_4,
            answer_5,
            answer_6,
            answer_7,
            answer_8,
            answer_9,
            answer_10,
        }
        if (hotelFaqs?.data[0]?._id) {
            try {
                const response = await axios.patch(`${BASEURL}/partner/edit-faq/${hotelFaqs?.data[0]?._id}`, data, {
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
                const response = await axios.post(`${BASEURL}/partner/add-faq`, data, {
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

    const handleReset = async () => {
        try {
            const response = await axios.delete(`${BASEURL}/partner/delete-faq/${hotelFaqs?.data[0]?._id}`, data, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });
            refetch()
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

    if (isLoading) {
        return <Loader></Loader>
    }

    // console.log(hotelFaqs)
    // const { checkIn, checkOut, visitors, children, pets, paymentMathod, } = hotelFaqs?.data[0]
    return (
        <div className=' mt-1 lg:pb-20'>
            <form onSubmit={handleAddHotelFaqs} className="form bg-white w-full shadow-md rounded-md p-5">
                <h3 className='flex justify-between items-center my-5 capitalize'>
                    <span className='font-semibold text-xl'>Frequently asked question</span>
                    {/* <span onClick={() => handleReset} className='cursor-pointer font-semibold text-sm text-red-500'>Reset Answer</span> */}
                </h3>
                <div className="w-full grid grid-cols-2 gap-6">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md  font-bold">1. When is check-in time?</span>
                        </label>
                        <textarea name='ans1' defaultValue={hotelFaqs?.data[0]?.answer_1} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write answer"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md  font-bold">2. Is there any parking fees?</span>
                        </label>
                        <textarea name='ans2' defaultValue={hotelFaqs?.data[0]?.answer_2} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write answer"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md  font-bold">3. What is check-out time? </span>
                        </label>
                        <textarea name='ans3' defaultValue={hotelFaqs?.data[0]?.answer_3} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write answer"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md  font-bold">  4. Does this hotel allow pets?</span>
                        </label>
                        <textarea name='ans4' defaultValue={hotelFaqs?.data[0]?.answer_4} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write answer"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md  font-bold">5. Does this hotel provide airport shuttle service?</span>
                        </label>
                        <textarea name='ans5' defaultValue={hotelFaqs?.data[0]?.answer_5} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write answer"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md  font-bold">6. Does this hotel have pool?</span>
                        </label>
                        <textarea name='ans6' defaultValue={hotelFaqs?.data[0]?.answer_6} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write answer"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md  font-bold">7. Does they provide breakfast?</span>
                        </label>
                        <textarea name='ans7' defaultValue={hotelFaqs?.data[0]?.answer_7} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write answer"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md  font-bold">8. Does this hotel have GYM?</span>
                        </label>
                        <textarea name='ans8' defaultValue={hotelFaqs?.data[0]?.answer_8} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write answer"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md  font-bold">9. Does this hotel have SPA?</span>
                        </label>
                        <textarea name='ans9' defaultValue={hotelFaqs?.data[0]?.answer_9} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write answer"></textarea>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-md  font-bold">10. Does this hotel have BAR?</span>
                        </label>
                        <textarea name='ans10' defaultValue={hotelFaqs?.data[0]?.answer_10} className="textarea textarea-bordered w-full textarea-xs" placeholder="Write answer"></textarea>
                    </div>
                    <div className="flex flex-col gap-2 mt-2 items-center justify-center">
                        {/* <input type="submit" value="add" className='company_inf_add_btn bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2]  w-full py-2 uppercase' /> */}
                    </div>
                    <div className="flex flex-col gap-2 mt-2 items-center justify-center">
                        <input type="submit" value="Save" className='company_inf_add_btn bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2]  w-full py-2 uppercase' />
                    </div>
                </div>
            </form>
            {/* <div>
                <h3 className='font-semibold text-xl mt-5'>Example UI</h3>
                <img className='w-full' src={example} alt="" />
            </div> */}
        </div>
    )
}

export default HotelFAQ