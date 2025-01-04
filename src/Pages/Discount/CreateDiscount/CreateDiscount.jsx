import React, { useState } from 'react'
import { IoIosAddCircleOutline } from 'react-icons/io';
import { IoMdRefresh } from 'react-icons/io';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import Swal from 'sweetalert2';
import BASEURL from '../../../../Constants';

const CreateDiscount = () => {
      const [openNewBox, setOpenNewBox] = useState(false);
      const [confirmText, setConfirmText] = useState(generateRandomText());
      const [confirmTextValue, setConfirmTextValue] = useState("");
      const hotelId = localStorage.getItem("hotelId")
      const handleRefreshClick = () => {
            setConfirmText(generateRandomText());
        };
        function generateRandomText() {
            const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            let randomText = '';
    
            for (let i = 0; i < 8; i++) {
                const randomIndex = Math.floor(Math.random() * characters.length);
                randomText += characters.charAt(randomIndex);
            }
    
            return randomText;
        }
    
      const handlerAddFacilityOpen = () => {
            setOpenNewBox(true)
      }
      const handlerAddFacilityClose = () => {
            setOpenNewBox(false)
      }
      // =====================================================
      //      This code for Create New Disc0unt And Items
      // =====================================================
      const handleCreateService = async (event) => {
            event.preventDefault()
            const form = event.target;
            const name = form.name.value;
            const price = form.price.value;

            const data = {
                  hotel: hotelId,
                  title: name,
                  price: price
            }
            try {
                  const response = await axios.post(`${BASEURL}/partner/service`, data,
                        {
                              headers: {
                                    Authorization: localStorage.getItem("token")
                              }
                        }
                  )
                  refetch()
                  Swal.fire(
                        'Good job!',
                        `${response.data.message}`,
                        'success'
                  )
                  setOpenNewBox(false)
                  console.log(response.data)
                  return response.data;
            }
            catch (error) {
                  toast.error(`${error.response.data.message}`, {
                        position: "top-center",
                        autoClose: 5000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "light",
                  });
                  console.log(error.response.data)
                  throw new Error(error.response.data);
            }


      }

      return (
            <div className="create_coupon mb-2 p-5">
                  {
                        !openNewBox ?
                              <label onClick={handlerAddFacilityOpen} htmlFor="my-modal-3" className="p-1 inline-block text-gray-400 font-semibold text-2xl cursor-pointer rounded-md shadow-xl m-1"><IoIosAddCircleOutline /></label>
                              :
                              <form onSubmit={handleCreateService} className='py-5 form flex flex-col gap-4 m-4 w-3/4 border-4 border-white rounded-md shadow-md p-4'>
                                    <h6 className='uppercase text-white text-center my-3 font-semibold text-xl'>Create a new coupon</h6>
                                    <div className="fild-container flex items-center">
                                          <div className=" font-semibold  w-60 text-gray-600">Coupon Name:</div>
                                          <div className="input-fild w-full">
                                                <input required name='name' type="text" placeholder="Type here" className="input-fild input-sm w-full" />
                                          </div>
                                    </div>
                                    <div className="fild-container flex items-center">
                                          <div className=" font-semibold  w-60 text-gray-600">Coupon Type:</div>

                                          <div className=" flex items-center w-full gap-5">
                                                <div className="form-control">
                                                      <label className="label cursor-pointer gap-2">
                                                            <span className="label-text">Parseint %</span>
                                                            <input type="radio" name="radio-10" className="radio checked:bg-blue-500" defaultChecked />
                                                      </label>
                                                </div>
                                                <div className="form-control">
                                                      <label className="label cursor-pointer gap-2">
                                                            <span className="label-text">Fix Amount</span>
                                                            <input type="radio" name="radio-10" className="radio checked:bg-red-500" />
                                                      </label>
                                                </div>
                                          </div>
                                    </div>
                                    <div className="fild-container flex items-center">
                                          <div className=" font-semibold  w-60 text-gray-600">Amount/Value:</div>
                                          <div className="input-fild w-full">
                                                <input required name='price' type="number" placeholder="50% / 5000" className="input-fild input-sm w-full" />
                                          </div>
                                    </div>
                                    <div className="fild-container flex items-center">
                                          <div className=" font-semibold  w-60 text-gray-600">Coupon Code:</div>
                                          <div className="input-fild w-full">
                                          <label className="label flex gap-3 items-center">
                                                <h2 id='random_text' className='text-2xl font-bold text-center text-gray-400'>{confirmText}</h2>
                                                <span id='ReGanarate' className='text-2xl font-semibold cursor-pointer' onClick={handleRefreshClick}><IoMdRefresh /></span>
                                          </label>
                                          </div>
                                    </div>
                                    <div className="fild-container flex items-center">
                                          <div className=" font-semibold  w-60 text-gray-600">Node:</div>
                                          <div className="input-fild w-full">
                                                <textarea required name='node' type="text" placeholder="Write a spacial note for this coupon" className="textarea textarea-info w-full"></textarea>                                          </div>
                                    </div>
                                    <div className="fild-container flex items-center">
                                          <div className=" font-semibold  w-60 text-gray-600"></div>
                                          <div className=" flex items-center justify-end gap-5 w-full mb-5">
                                                <button onClick={handlerAddFacilityClose} className='btn btn-xs btn-warning btn-outline'>Close</button>
                                                <input type='submit' value="Create" className="btn btn-xs btn-primary  transition text-white font-bold " />
                                          </div>
                                    </div>
                              </form>
                  }

            </div>
      )
}

export default CreateDiscount