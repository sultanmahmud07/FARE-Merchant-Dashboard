import React, { useState } from 'react';
import { LuImagePlus } from 'react-icons/lu';
import { MdAddchart } from 'react-icons/md';
import { toast } from 'react-hot-toast';
import Swal from 'sweetalert2';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import BASEURL from '../../../../Constants';
import Loader from '../../Shared/Loader/Loader';
import SliderCard from '../../Promotion/SliderCard/SliderCard';
import { RiDeleteBin6Fill } from 'react-icons/ri';
import { LuClipboardEdit } from 'react-icons/lu';
import ConfirmationModal from '../../Shared/ConfirmationModal/ConfirmationModal';

const PropertyPolicy = () => {
  const [addActive, setAddActive] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [polityData, setPolityData] = useState("");
  const hotelId = localStorage.getItem("hotelId");
  const [activeIndex, setActiveIndex] = useState(null);
  const [deleteingPolicy, setdeleteingPolicy] = useState(null);

  const handleEditData = (policy) => {
    setIsEdit(false);
    setPolityData(null)
      // Use setTimeout to set isEdit to true after 1 second
  setTimeout(() => {
    setIsEdit(true);
  }, 1000);

    setPolityData(policy)
    setIsEdit(true);
  }
  const handleUpdateCancle = () => {
    setIsEdit(false);
  }
  const handleAddSliderBtnActive = () => {
    setAddActive(true);
  }
  const handleSliderCancle = () => {
    setAddActive(false);
  }
  const handleToggle = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };


    //=====================================================
  // <<<<<<<<< This code for policy Data Recived >>>>>>>>>>
    //=====================================================
  const { data: policyItems = [], refetch, isLoading } = useQuery({
    queryKey: ['policyItems'],
    queryFn: async () => {
      const response = await axios.get(`${BASEURL}/partner/partner-hotel-policy`,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: "Bearer " + localStorage.getItem("token")
          }
        }
      )
      return response.data;
    }
  })
  //=====================================================
  //    <<<<< This code for new polity add >>>>>
  //=====================================================
  const handleAddFacility = async (event) => {
    event.preventDefault();
    const form = event.target;
    const title = form.title.value;
    const description = form.description.value;
    const hotel_id = localStorage.getItem("hotelId")

    const facilityData = {
      title,
      description,
      hotel_id
    }
    try {
      const response = await axios.post(`${BASEURL}/partner/partner-hotel-policy`, facilityData, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token")
        }
      });
      refetch()
      form.reset("")
      setAddActive(false);
      toast.success(`${response.data.msg}`)
      console.log(response);
      // return response;
    } catch (error) {
      console.log(error);
      console.log(error.response.data);
      toast.error(`${error.response.data.message}`)
      throw new Error(error.response.data.message);
    }
  }
  //=====================================================
  //  <<<<<  This is Room Data Delete function >>>>>>>>>
    //=====================================================
  const handleDeleteRoom = async (policy) => {
    // console.log(policy)
    try {
      const response = await axios.delete(`${BASEURL}/partner/partner-hotel-policy/${policy?.id}`, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token")
        }
      });

      toast.success(`${response.data.msg}`)
      console.log(response.data);
      refetch()
      setdeleteingPolicy(null)
      return response.data;
    } catch (error) {
      console.log(error);
      toast.error(`${error?.response?.data?.message}`)
      throw new Error(error?.response?.data?.message);
    }
  }
    //=====================================================
  //    <<<<< This code for new polity add >>>>>
  //=====================================================
  const handleUpdateFacility = async (event) => {
    event.preventDefault();
    const form = event.target;
    const title = form.title.value;
    const description = form.description.value;

    const data = {
      title,
      description,
    }
    console.log(data)
    try {
      const response = await axios.put(`${BASEURL}/partner/partner-hotel-policy/${polityData?.id}`, data, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token")
        }
      });
      refetch()
      form.reset("")
      setIsEdit(false);
      toast.success(`${response.data.msg}`)
      console.log(response);
      // return response;
    } catch (error) {
      console.log(error);
      console.log(error.response.data);
      toast.error(`${error.response.data.message}`)
      throw new Error(error.response.data.message);
    }
  }
console.log(polityData)

  //  <<<<<  This is Modull Close function >>>>>>>>>>>>>>>>>>
  const cencelModal = () => {
    setdeleteingPolicy(null)
  };


  console.log(policyItems)
  if (isLoading) {
      return <Loader></Loader>
  }
  return (
    <div className='bg-white shadow-md rounded-md p-5 mt-1 lg:pb-20'>
      {addActive ? (
        <form onSubmit={handleAddFacility} className="form w-full shadow-md rounded-md p-5">
          <div className="w-full flex gap-4 items-center">
            <div className="w-full md:w-3/4">
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input name="title" type="text" placeholder="Enter your slider title" className="input input-sm   input-bordered w-full" />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Discription</span>
                </label>
                <textarea name='description' className="textarea textarea-bordered w-full textarea-xs" placeholder="Provide Your Link"></textarea>
              </div>
            </div>
            <div className="w-1/4 md:px-8 flex flex-col gap-2 mt-2 items-center justify-center">
              <button onClick={handleSliderCancle} type='button' className='btn btn-outline btn-error w-full btn-sm'>Cancel</button>
              <input type="submit" value="add" className='company_inf_add_btn bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2]  w-full py-2 uppercase' />
            </div>
          </div>
        </form>
      ) : (
        <div className="flex items-center justify-start my-5">
          <span onClick={handleAddSliderBtnActive} className='text-4xl text-gray-600 font-bold cursor-pointer shadow-md p-2 rounded'><MdAddchart /> </span>
        </div>
      )}

<form onSubmit={handleUpdateFacility} className={`form w-full shadow-md rounded-md p-5 ${isEdit ? "block" : "hidden"}`}>
          <div className="w-full flex gap-4 items-center">
            <div className="w-full md:w-3/4">
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input name="title" defaultValue={polityData.title} type="text" placeholder="Enter your slider title" className="input input-sm   input-bordered w-full" />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Discription</span>
                </label>
                <textarea name='description'  defaultValue={polityData.description} className="textarea textarea-bordered w-full textarea-xs" placeholder="Provide Your Link"></textarea>
              </div>
            </div>
            <div className="w-1/4 md:px-8 flex flex-col gap-2 mt-2 items-center justify-center">
              <button onClick={handleUpdateCancle} type='button' className='btn btn-outline btn-error w-full btn-sm'>Cancel</button>
              <input type="submit" value="Update" className='company_inf_add_btn bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2]  w-full py-2 uppercase' />
            </div>
          </div>
        </form>


      {/* added slider container here  */}
      {
        policyItems &&
        <div className="mt-8">
          <h3 className='text-xl font-semibold text-gray-600'>Already added Policy !!</h3>
          <div className="flex flex-col gap-5">
            {policyItems.map((policy, index) => (
              <div
                key={index}
                className="border-b relative border-gray-300 py-2 transition duration-300 ease-in-out"
              >
                <button
                  className="flex items-center justify-between w-full px-4 py-2 focus:outline-none text-left font-medium text-lg text-gray-800 hover:bg-gray-100"
                  onClick={() => handleToggle(index)}
                >
                  {policy.title}
                  <span className="ml-2 flex gap-5 items-center">

                    {activeIndex === index ? (
                      <svg
                        className="w-4 h-4 fill-current text-gray-500"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm-2.293-7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 11-1.414 1.414L11 8.414l-2.293 2.293a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-4 h-4 fill-current text-gray-500"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm0 1a9 9 0 100-18 9 9 0 000 18zm-5-9a1 1 0 010-2h10a1 1 0 010 2H5z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}

                    <>
                      <span onClick={() => handleEditData(policy)} className='text-xl cursor-pointer text-gray-400 hover:text-blue-400'><LuClipboardEdit /></span>
                      <label onClick={() => setdeleteingPolicy(policy)} htmlFor="confirmation-modal" className='text-xl cursor-pointer  text-gray-400 hover:text-red-400'><RiDeleteBin6Fill /></label>
                    </>
                  </span>
                </button>
                {activeIndex === index && (
                  <div className="px-4 py-2 mt-2 bg-gray-100 text-gray-700 rounded">
                    {policy.description}
                  </div>
                )}
                {/* <div className='absolute right-16 top-5 flex gap-5 '>
                  <span className='text-xl cursor-pointer text-gray-400 hover:text-blue-400'><LuClipboardEdit /></span>
                  <label onClick={() => setdeleteingPolicy(policy)} htmlFor="confirmation-modal" className='text-xl cursor-pointer  text-gray-400 hover:text-red-400'><RiDeleteBin6Fill /></label>
                  <span className='text-xl cursor-pointer hover:text-red-500'><RiDeleteBin6Fill /></span>
                </div> */}
              </div>
            ))}
          </div>
        </div>
      }
      {
        deleteingPolicy && <ConfirmationModal
          title={`Are you sure you want to delete?`}
          message={`If you delete ${deleteingPolicy?.title}. It cannot be undon`}
          closeModal={cencelModal}
          successAction={handleDeleteRoom}
          successButton={`Delete`}
          modalData={deleteingPolicy}
        ></ConfirmationModal>
      }
    </div>
  )
}

export default PropertyPolicy