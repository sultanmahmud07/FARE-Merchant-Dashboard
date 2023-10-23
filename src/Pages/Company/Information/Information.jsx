import React, { useEffect, useState } from 'react'
import { LuImagePlus } from 'react-icons/lu';
import { FaStar } from 'react-icons/fa';
import { MdOutlineFlipCameraIos } from 'react-icons/md';
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import axios from 'axios';
import { LuEdit } from 'react-icons/lu';
import BASEURL from '../../../../Constants';
import Loader from '../../Shared/Loader/Loader';

const Information = () => {
  const [previewImage, setPreviewImage] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [updateImage, setUpdateImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setSelectedImage(file);

    const reader = new FileReader();
    reader.onload = () => {
      setPreviewImage(reader.result);
    };
    reader.readAsDataURL(file);
  };


  // <<<<<<<<< Property informations Data Recived >>>>>>>>>>
  const { data: propertyInfo = [], refetch, isLoading } = useQuery({
    queryKey: ['propertyInfo'],
    queryFn: async () => {
      const response = await axios.get(`${BASEURL}/partner/partner-hotel`,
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

  useEffect(() => {
    if (selectedImage) {
      // console.log("new Image:", selectedImage)
      setUpdateImage(selectedImage)
    }
    else {
      // console.log("Old Image:", propertyInfo?.data[0]?.logo)
      setUpdateImage(propertyInfo.data ? propertyInfo?.data[0]?.logo : null)
      // setUpdateImage(null)
    }
  }, [selectedImage])
  // <<<<<<<<< Property informations Data Updated here >>>>>>>>>>
  const handleUpdateInfo = async (event) => {
    event.preventDefault()
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const contact = form.contact.value;
    const category = form.category.value;
    const address = form.address.value;
    const discription = form.discription.value;
    let data = {
      name,
      email,
      contact,
      category,
      address,
      discription,
    }
    if(previewImage){
      data = {
        ...data,
        logo: previewImage
      }
    }
    console.log(data)
    try {
      const response = await axios.put(`${BASEURL}/partner/partner-update-hotel/${propertyInfo?.data[0]?.id}`, data, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token")
        }
      });
      refetch()
      toast.success(`${response.data.msg}`)
      console.log(response.data);
      return response.data;
    } catch (error) {
      console.log(error.response.data);
      toast.error(`${error.response.data.message}`)
      throw new Error(error.response.data.message);
    }
  }



  if (isLoading) {
    return <Loader></Loader>
  }
  // console.log(propertyInfo)
  return (
    <div className=' shadow-md pt-4'>

      {
        propertyInfo.data ?
          <div className="shadow-md bg-white rounded-md w-full mx-auto mb-4">
            <div className="add_h_d_heater text-gray-600 flex items-center gap-2 bg-[#F9FAFD] py-3 p-16 ">
              <h2 className='font-bold text-lg'>{propertyInfo?.data[0]?.name}</h2> <span>(4.5)</span><span className='text-yellow-500'><FaStar /></span>
            </div>
            <div className="show_info grid grid-cols-2 text-gray-600 gap-2 mt-3 px-16">
              <div className="flex flex-col gap-2 text-sm">
                <p className='font-semibold flex items-center gap-4'><span>Name : </span><span className='capitalize'>{propertyInfo?.data[0]?.name}</span></p>
                <p className='font-semibold flex items-center gap-4'><span>Email : </span><span className='capitalize'>{propertyInfo?.data[0]?.email}</span></p>
                <p className='font-semibold flex items-center gap-4'><span>Account No : </span><span className='capitalize'>{propertyInfo?.data[0]?.account_id}</span></p>
                <p className='font-semibold flex items-center gap-4'><span>Total Floor : </span><span className='capitalize'>{propertyInfo?.data[0]?.total_floor}</span></p>
                <p className='font-semibold flex items-center gap-4'><span>Total Rooms : </span><span className='capitalize'>{propertyInfo?.data[0]?.total_room}</span></p>
                <p className='font-semibold flex items-center gap-4'><span>Construction Year: </span><span className='capitalize'>{propertyInfo?.data[0]?.construction_year}</span></p>
                {/* <p className='font-semibold flex items-center gap-4'><span>Admin Commission : </span><span className='capitalize'>{propertyInfo?.data[0]?.admin_commission}</span></p> */}
              </div>
              {/* Hotel Logo update  */}
              <div className="flex justify-end">
                 {/* This code for Profile image select  */}
                 <div className="w-60  h-44 flex items-center justify-center">
                      <input
                        type="file"
                        id="image"
                        name="image"
                        accept="image/*"
                        className="hidden input-fild w-full bg-white"
                        onChange={handleImageChange}
                      />
                      <div className="flex items-center justify-start relative flex-col gap-1 w-full h-full rounded-md">
                        {previewImage &&
                          <img
                            src={previewImage}
                            alt="Selected Image"
                            className="w-full h-full shadow "
                          />}
                        {previewImage ? (
                          <div className='change-container  cursor-pointer flex items-center justify-center absolute top-0 left-0 w-full h-full' onClick={() => document.getElementById('image').click()}>
                            <span className="change-image font-bold text-3xl text-gray-200"><LuEdit /></span>
                          </div>
                        ) : (
                          <div className="pre_image relative h-full">
                            <div className='change-container  cursor-pointer flex items-center justify-center absolute top-0 left-0 w-full h-full' onClick={() => document.getElementById('image').click()}>
                              <span className="change-image font-bold text-3xl text-gray-200"><LuEdit /></span>
                            </div>
                            {
                              propertyInfo?.data[0]?.logo
                                ?
                                <img className="w-full h-full shadow " src={propertyInfo?.data[0]?.logo} alt="profile-img" />
                                :
                                <img className="w-full h-full shadow " src="https://assets.hongkiat.com/uploads/psd-text-svg/logo-example.jpg" alt="logo-img" />
                            }
                          </div>
                        )}
                      </div>
                    </div>
              </div>
            </div>
            <div className="divider">And</div>
            <form onSubmit={handleUpdateInfo} className="fomm  flex gap-5 flex-col px-16">
              <div className="fild-container flex items-center">
                <div className="w-1/4 font-semibold text-gray-600">Name:</div>
                <div className="input-fild w-full">
                  <input name='name' readOnly defaultValue={propertyInfo?.data[0]?.name} type="text" placeholder="Type here" className="input-fild " />
                </div>
              </div>
              <div className="fild-container flex items-center">
                <div className="w-1/4 font-semibold text-gray-600">Phone:</div>
                <div className="input-fild w-full">
                  <input name='contact' defaultValue={propertyInfo?.data[0]?.contact} type="text" placeholder="Type here" className="input-fild " />
                </div>
              </div>
              <div className="fild-container flex items-center">
                <div className="w-1/4 font-semibold text-gray-600">Email:</div>
                <div className="input-fild w-full">
                  <input name='email' defaultValue={propertyInfo?.data[0]?.email} type="text" placeholder="Type here" className="input-fild " />
                </div>
              </div>
              <div className="fild-container flex items-center">
                <div className="w-1/4 font-semibold text-gray-600">Stare:</div>
                <div className="input-fild w-full">
                  <input name='category' defaultValue={propertyInfo?.data[0]?.category} type="text" placeholder="Type here" className="input-fild " />
                </div>
              </div>
              <div className="fild-container flex items-center">
                <div className="w-1/4 font-semibold text-gray-600">Location:</div>
                <div className="input-fild w-full">
                  <input name='address' defaultValue={propertyInfo?.data[0]?.address} type="text" placeholder="Type here" className="input-fild" />
                </div>
              </div>

              <div className="fild-container flex items-start">
                <div className="w-1/4 font-semibold text-gray-600">Description:</div>
                <div className="input-fild w-full">
                  <textarea defaultValue={propertyInfo?.data[0]?.description} name='discription' className="input-fild " placeholder="Description"></textarea>
                </div>
              </div>
              <div className="button my-5">
                <input type="submit" value="Update Now" className='company_inf_add_btn bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2]  w-full py-2 uppercase' />
              </div>
            </form>
          </div>
          :
          <h1 className='text-gray-400 py-28 text-xl text-center'>No Data Found!</h1>
      }
    </div>
  )
}

export default Information