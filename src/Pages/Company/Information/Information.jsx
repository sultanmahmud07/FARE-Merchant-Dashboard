import React, { useEffect, useState } from 'react'
import { LuImagePlus } from 'react-icons/lu';
import { FaStar } from 'react-icons/fa';
import { MdOutlineFlipCameraIos } from 'react-icons/md';
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import axios from 'axios';
import BASEURL from '../../../../Constants';
import Loader from '../../Shared/Loader/Loader';

const Information = () => {
  const [previewImage, setPreviewImage] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [updateImage, setUpdateImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setSelectedImage(file);
    setPreviewImage(URL.createObjectURL(file));
    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImage(reader.result);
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
    const data = {
      name,
      email,
      contact,
      category,
      address,
      discription,
      logo: updateImage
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
  console.log(propertyInfo)
  return (
    <div className=' shadow-md pt-4'>

      {
        propertyInfo.data ?
          <div className="shadow-md bg-white rounded-md w-full mx-auto mb-4">
            <div className="add_h_d_heater text-gray-600 flex items-center gap-2 bg-[#F9FAFD] py-3 p-16 ">
              <h2 className='font-bold text-lg'>{propertyInfo.data[0].name}</h2> <span>(4.5)</span><span className='text-yellow-500'><FaStar /></span>
            </div>
            <div className="show_info grid grid-cols-2 text-gray-600 gap-2 px-16">
              <div className="flex flex-col gap-5">
                <p className='font-semibold flex items-center gap-4'><span>Name : </span><span className='capitalize'>{propertyInfo?.data[0]?.name}</span></p>
                <p className='font-semibold flex items-center gap-4'><span>Email : </span><span className='capitalize'>{propertyInfo?.data[0]?.email}</span></p>
              </div>
              <div className="flex flex-col  gap-5">
                <p className='font-semibold flex items-center gap-4'><span>Account No : </span><span className='capitalize'>{propertyInfo?.data[0]?.account_id}</span></p>
                <p className='font-semibold flex items-center gap-4'><span>Admin Commission : </span><span className='capitalize'>{propertyInfo?.data[0]?.admin_commission}</span></p>
              </div>
            </div>
            <div className="divider">OR</div>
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
                  <textarea name='discription' className="input-fild " placeholder="Description"></textarea>
                </div>
              </div>
              <div className="fild-container flex items-center">
                <div className="w-1/4 font-semibold text-gray-600">Property Logo:</div>
                <div className=" w-full">
                  {/* select logo option */}
                  {
                    propertyInfo?.data[0]?.logo &&
                    <div className="ll">
                      <img className=" w-24 h-24 shadow mr-2 " src={propertyInfo?.data[0]?.logo} alt="" />
                    </div>

                  }

                  <div className="flex items-center justify-center">
                    {/* <label htmlFor="image" className="mr-2">Select an image:</label> */}
                    <input
                      type="file"
                      id="image"
                      name="image"
                      accept="image/*"
                      className="hidden input-fild bg-white  "
                      onChange={handleImageChange}
                    />
                    <div className="flex items-center justify-start w-full py-2 rounded-md">
                      {previewImage ? (
                        <div className="flex items-center gap-3">

                          <button
                            type="button"
                            className=" rounded-md relative logo_img_box"
                            onClick={() => document.getElementById('image').click()}
                          >
                            <img
                              src={previewImage}
                              alt="Selected Image"
                              className=" w-24 h-24 shadow mr-2 "
                            />
                            <div className="logo_camera_icon">
                              <div className=" absolute top-0 flex text-5xl bg-[#0000002a] text-gray-600 items-center justify-center left-0 w-full h-full">
                                <MdOutlineFlipCameraIos />
                              </div>
                            </div>
                          </button>
                        </div>
                      ) : (

                        <button
                          type="button"
                          className=" w-full flex justify-center rounded-md text-4xl text-gray-500 bg-[#F9FAFD]  p-3"
                          onClick={() => document.getElementById('image').click()}
                        >
                          <LuImagePlus />
                        </button>

                      )}
                    </div>
                  </div>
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