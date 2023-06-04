import React, { useState } from 'react'
import { ImImage } from 'react-icons/im';

const Promotion = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const form = [
    {
      id: 1
    },
    {
      id: 2
    },
    {
      id: 3
    },
  ]

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setSelectedImage(file);
    setPreviewImage(URL.createObjectURL(file));
  };
  return (
    <div className='bg-white p-5'>
      <div className="grid grid-1 md:grid-cols-2 gap-5">
        {
          form.map(() => {
            return(
              <div className="shadow-md ">
              <div className="add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-4  text-lg">
                Property info
              </div>
              <form className="fomm  flex gap-3 flex-col p-4">
                <div className="fild-container flex items-center">
                  <div className="w-1/4 font-semibold text-gray-500">Name:</div>
                  <div className="input-fild w-full">
                    <input type="text" placeholder="Type here" className="input-fild " />
                  </div>
                </div>
                <div className="fild-container flex items-center">
                  <div className="w-1/4 font-semibold text-gray-500">Location:</div>
                  <div className="input-fild w-full">
                    <input type="text" placeholder="Type here" className="input-fild " />
                  </div>
                </div>
                <div className="fild-container flex items-center">
                  <div className="w-1/4 font-semibold text-gray-500">Logo:</div>
                  <div className="input-fild w-full">
                    {/* select logo option */}
                    <div className="flex items-center justify-center">
                      {/* <label htmlFor="image" className="mr-2">Select an image:</label> */}
                      <input
                        type="file"
                        id="image"
                        name="image"
                        accept="image/*"
                        className="hidden input-fild"
                        onChange={handleImageChange}
                      />
                      <div className="flex items-center justify-center w-full px-4 py-2 bg-gray-200 border border-gray-300 rounded-md">
                        {previewImage ? (
                          <img
                            src={previewImage}
                            alt="Selected Image"
                            className="w-10 h-10 mr-2 rounded-full"
                          />
                        ) : (
                          <span className="mr-2">Select your logo</span>
                        )}
                        <button
                          type="button"
                          className=" rounded-md"
                          onClick={() => document.getElementById('image').click()}
                        >
                         <ImImage/>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="fild-container flex items-start">
                  <div className="w-1/4 font-semibold text-gray-500">Description:</div>
                  <div className="input-fild w-full">
                    <textarea className="input-fild " placeholder="Description"></textarea>
                  </div>
                </div>
                <div className="button mt-5">
                  <input type="submit" value="submit" className='btn btn-primary w-full btn-sm' />
                </div>
              </form>
            </div>
            )
          })
        }
     
      </div>
    </div>
  )
}

export default Promotion