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
    <div className=' h-screen shadow-md pt-4'>

      <div className="shadow-md bg-white rounded-md w-full mx-auto mb-4">
        <div className="add_h_d_heater text-gray-600 font-bold bg-[#F9FAFD] py-3 p-16 text-lg">
          Property info
        </div>
        <form className="fomm  flex gap-5 flex-col p-16">
          <div className="fild-container flex items-center">
            <div className="w-1/4 font-semibold text-gray-600">Name:</div>
            <div className="input-fild w-full">
              <input type="text" placeholder="Type here" className="input-fild " />
            </div>
          </div>
          <div className="fild-container flex items-center">
            <div className="w-1/4 font-semibold text-gray-600">Location:</div>
            <div className="input-fild w-full">
              <input type="text" placeholder="Type here" className="input-fild" />
            </div>
          </div>

          <div className="fild-container flex items-start">
            <div className="w-1/4 font-semibold text-gray-600">Description:</div>
            <div className="input-fild w-full">
              <textarea className="input-fild " placeholder="Description"></textarea>
            </div>
          </div>
          <div className="fild-container flex items-start">
            <div className="w-1/4 font-semibold text-gray-600">Company Policy:</div>
            <div className="input-fild w-full">
              <textarea className="input-fild " placeholder="Policy"></textarea>
            </div>
          </div>
          <div className="fild-container flex items-center">
            <div className="w-1/4 font-semibold text-gray-600">Company Logo span</div>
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
                <div className="flex items-center justify-start w-full py-2 rounded-md">
                  {previewImage ? (
                  <div className="flex items-center gap-3"> 
                      <img
                      src={previewImage}
                      alt="Selected Image"
                      className="w-24 h-24 shadow mr-2 "
                    />
                    
                  <button
                  type="button"
                  className=" rounded-md text-xs text-black bg-[#13f51362] border-dashed p-3"
                  onClick={() => document.getElementById('image').click()}
                >
                  Change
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
    </div>
  )
}

export default Information