import React, { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { IoIosAddCircleOutline } from 'react-icons/io';
import { handler } from 'daisyui';
// import 'react-toastify/dist/ReactToastify.css';

const PropertyRoomFacilities = () => {
  const [openNewBox, setOpenNewBox] = useState(false);
  const [addFacility, setAddFacility] = useState('');

  const facilities = [
    {
      id: 1,
      name: 'Bedroom',
      items: ["In-Room Safe", "Air Conditioning", "Blankets", "Blankets", "Blankets", "Fan"]
    },
    {
      id: 2,
      name: 'Media & Technology',
      items: ["Wi-Fi", "Cable TV", "Cable TV", "Cable TV", "Internet", "TV"]
    },
    {
      id: 3,
      name: 'Car Services',
      items: ["Car Rental", "Security", "Washing", "Security", "Security",]

    },
    {
      id: 3,
      name: 'Car Services',
      items: ["Car Rental", "Security", "Washing", "Security", "Security",]

    },
    {
      id: 4,
      name: 'Bathroom',
      items: ["Toiletries", "Bathroom", "Towels", "Towels", "Towels",]
    },
    {
      id: 5,
      name: 'Food & Drink',
      items: ["Free Welcome Drink", "Free Bottled Water", "Free Coffe",]
    },
    {
      id: 5,
      name: 'Food & Drink',
      items: ["Free Welcome Drink", "Free Bottled Water", "Free Coffe",]
    },
    {
      id: 5,
      name: 'Food & Drink',
      items: ["Free Welcome Drink", "Free Bottled Water", "Free Coffe",]
    },
    {
      id: 6,
      name: 'Others',
      items: ["Wheelchair Friendly", "Housekeeping", "Disability-friendly Bathroom", "Room Service"]

    },
  ]

  const handleAddFacilityState = (event) => {
    setAddFacility(event.target.value)
  }
  const handleAddFacility = (event) => {
    event.preventDefault();
    toast.success("Your Facility add request success!")
    // console.log(addFacility)
  }
  const handlerAddFacilityOpen = () => {
    setOpenNewBox(true)
    console.log("add")
  }
  const handleCreateFacility = (event) => {
    event.preventDefault()
    const form = event.target;
    const facilityName = form.facilityName.value;
    const itemName = form.facilityItem.value;

const data = {
  facilityName,
  itemName
}
console.log(data)

    setOpenNewBox(false)
  }

  return (
    <div className="bg-white shadow-xl rounded-xl mt-1">
      {
        !openNewBox ?
        <label onClick={handlerAddFacilityOpen} htmlFor="my-modal-3" className="p-1 inline-block text-gray-400 font-semibold text-2xl cursor-pointer rounded-md shadow-xl m-3"><IoIosAddCircleOutline /></label>
     :
<form onSubmit={handleCreateFacility} className='form flex flex-col gap-4 m-4 w-96 rounded-md shadow-md p-4'>
            <div className="fild-container flex items-center">
                <div className=" font-semibold  w-40 text-gray-600">Facility Name:</div>
                <div className="input-fild w-full">
                  <input name='facilityName' type="text" placeholder="Type here" className="input-fild input-sm w-full" />
                </div>
              </div>
            <div className="fild-container flex items-center">
                <div className=" font-semibold  w-40 text-gray-600">Facility Item:</div>
                <div className="input-fild w-full">
                  <input name='facilityItem' type="text" placeholder="Type here" className="input-fild input-sm w-full" />
                </div>
              </div>
              <input  type='submit'  value="Create" className="btn btn-sm btn-primary mb-5 transition text-white font-bold w-full" />
            </form>
      }
            
      <h5 className="add_h_d_heater font-bold bg-[#EDF2F9] py-3 p-5  text-lg">Add Your Hotel Facilities</h5>
      <div className="facilities-container justify-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-6 gap-8 p-5">

        {
          facilities.map((facilite, i) => {
            return (
              <div key={i} className="shadow-lg   rounded-md">
                <div className="bg-[#EDF2F9] add_f_d_heater  p-2 px-4">
                  <p className="font-bold text-sm mt-2 ">{facilite.name}</p>
                </div>
                <div className="p-4">
                  {
                    facilite.items.map((item, i) => {
                      return (
                        <div key={i} className="form-control w-full">
                          <label className="cursor-pointer justify-start gap-3 label">
                            <input type="checkbox" className="toggle toggle-xs toggle-primary" />
                            <span className="label-text">{item}</span>
                          </label>
                        </div>
                      )
                    })
                  }
                  <div className="relative">
                    <input onChange={handleAddFacilityState} name="facility" type="text" placeholder="request for add" className="input input-xs input-bordered outline-none f_input w-full pr-16" />
                    <button onClick={handleAddFacility} className=" bg-blue-300 input-xs absolute top-0 right-0 f_btn rounded-l-none cursor-pointer">Add</button>
                  </div>
                  {/* <div className="form-control">
                                        <div className="input-group">
                                            <input type="text" placeholder="Search…" className="input input-bordered" />
                                            <button className="btn btn-square">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                            </button>
                                        </div>
                                    </div> */}
                </div>
              </div>
            )
          })
        }

      </div>

    </div>
  )
}

export default PropertyRoomFacilities