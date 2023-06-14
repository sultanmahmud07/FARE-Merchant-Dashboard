import React, { useState } from 'react'
import { LuImagePlus } from 'react-icons/lu';

const Information = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setSelectedImage(file);
    setPreviewImage(URL.createObjectURL(file));
  };
  return (
    <div className=' h-screen shadow-md pt-14'>

      <div className="shadow-md bg-white rounded-md w-8/12 mx-auto mb-4">
        <div className="add_h_d_heater font-bold bg-[#F9FAFD] py-3 p-6  text-lg">
          Property info
        </div>
        <form className="fomm  flex gap-5 flex-col p-6">
          <div className="fild-container flex items-center">
            <div className="w-1/4 font-semibold text-gray-500">Name:</div>
            <div className="input-fild w-full">
              <input type="text" placeholder="Type here" className="input-fild " />
            </div>
          </div>
          <div className="fild-container flex items-center">
            <div className="w-1/4 font-semibold text-gray-500">Location:</div>
            <div className="input-fild w-full">
              <input type="text" placeholder="Type here" className="input-fild" />
            </div>
          </div>

          <div className="fild-container flex items-start">
            <div className="w-1/4 font-semibold text-gray-500">Description:</div>
            <div className="input-fild w-full">
              <textarea className="input-fild " placeholder="Description"></textarea>
            </div>
          </div>
          <div className="fild-container flex items-center">
            <div className="w-1/4 font-semibold text-gray-500">Logo:</div>
            <div className=" w-full">
              {/* select logo option */}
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
                <div className="flex items-center justify-start w-full px-4 py-2 rounded-md">
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt="Selected Image"
                      className="w-24 h-24 shadow mr-2 "
                    />
                  ) : (
                    <span className="mr-2 text-xs font-semibold text-green-600">Add Your Company Logo</span>
                  )}
                  <button
                    type="button"
                    className=" rounded-md text-4xl text-gray-500 bg-[#F9FAFD] border-dashed p-3"
                    onClick={() => document.getElementById('image').click()}
                  >
                    <LuImagePlus />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="button my-5">
            <input type="submit" value="add" className='company_inf_add_btn bg-gradient-to-r from-[#65CBE2] to-[#346FB7] hover:bg-gradient-to-r hover:from-[#346FB7] hover:to-[#65CBE2]  w-full py-2 uppercase' />
          </div>
        </form>
      </div>
    </div>
  )
}

export default Information