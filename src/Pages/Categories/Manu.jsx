import React, { useState, useEffect } from 'react';
import { GoDiffAdded } from 'react-icons/go';
import { CgRemoveR } from 'react-icons/cg';
import { AiOutlineCrown } from 'react-icons/ai';
import axios from 'axios';
import AddCategory from './AddCategory';
import ManageRoom from '../ManageRoom/ManageRoom';
import BASEURL from '../../../Constants';
import Loader from '../Shared/Loader/Loader';
import { IoIosCloseCircleOutline } from 'react-icons/io';
import { useQuery } from '@tanstack/react-query';
import CreateNewRoom from './CreateNewRoom';

const Menu = ({ sendCategory }) => {
  // const [activeMenu, setActiveMenu] = useState(roomTitles[0].title);
  const [activeMenu, setActiveMenu] = useState();
  const [roomId, setRoomId] = useState();
  const [addHotel, setAddHotel] = useState(false);
  const [facilitiesData, setFacilitiesData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hotelDataloading, setHotelDataloading] = useState(false);
  const [hotelData, setHotelData] = useState([]);
  const categoryId = sendCategory._id
  // console.log("hello",sendCategory)



  useEffect(() => {
    fetchFacilitiesData();
    ModifyCatergoryDataFetch(categoryId);
    // fetchRoomImagesData(roomId)
  }, [categoryId, ]);

  //===========================================================
  // <<<< Category Data Recived dependent on category id >>>>
  //============================================================
  const ModifyCatergoryDataFetch = async (categoryId) => {
    try {
      setHotelDataloading(true)
      const response = await axios.get(`${BASEURL}/partner/rooms/category/${categoryId}`,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization:  localStorage.getItem("token")
          }
        }
      )
      // console.log(response)
      setHotelData(response.data)
      // default 1st room selected >>>>>>>>>
      setActiveMenu(response?.data?.data[0]?.title)
      setRoomId(response?.data?.data[0])
      setHotelDataloading(false)
      return response.data;
    }
    catch (error) {
      console.log(error.response.data)
      throw new Error(error.response.data.message);
    }
  }
  // useEffect(() => {
  //   localStorage.setItem("activeManu", activeMenu)
  // },[activeMenu])
  //===========================================================
  //        <<<< Room facilities data fatching here >>>>
  //============================================================
  const fetchFacilitiesData = async () => {
    try {
      const response = await axios.get(`${BASEURL}/partner/room-facilities`, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: localStorage.getItem('token'),
        },
      });
      setFacilitiesData(response?.data?.data);
    } catch (error) {
      console.log(error.response.data);
      throw new Error(error.response.data.message);
    }
  };



  const handleMenuClick = (room) => {
    const {_id, title} = room
    setActiveMenu(title);
    setRoomId(room);
    setAddHotel(false);
  };

  const handleAddHotel = () => {
    setAddHotel(!addHotel);
    setActiveMenu('');
    setRoomId("");
  };








  if (hotelDataloading) {
    return <Loader></Loader>
    // return<p>Manu Data Loading....</p>
  }
  // console.log("Rooms:____",hotelData)
  return (
    <div className="">
      <div className="bg-[#ddf3f9] pt-1">
        <ul className="flex items-center">
        <span className=" px-3 font-bold uppercase text-black">ROOMS :</span>
          {
            hotelData?.data && <>
              {hotelData?.data.map((menuItem) => (
                <li
                title="This is room title!"
                  key={menuItem.title}
                  className={`p-3 flex items-center gap-1 cursor-pointer  font-semibold ${activeMenu === menuItem.title ? 'items_active' : ''
                    }`}
                  onClick={() => handleMenuClick(menuItem)}
                >
                  <span className={`  text-center flex items-center justify-center text-black  text-[16px] mr-1`}><AiOutlineCrown/></span>
                  {menuItem.title}
                </li>
                
              ))
              }
            </>
          }
          <li>
            {addHotel ? (
              <span
                onClick={handleAddHotel}
                className="p-4 pt-3 px-7 text-blue-500 bg-white  font-bold text-xl cursor-pointer rounded-md rounded-b-none  block ml-3"
              >
                <CgRemoveR />
              </span>
            ) : (
              <span
              title="Create a new room"
                onClick={handleAddHotel}
                className="p-2 bg-gray-50 text-gray-400 font-semibold text-xl cursor-pointer rounded-md shadow-xl block ml-3"
              >
                <GoDiffAdded />
              </span>
            )}
          </li>
        </ul>
      </div>
      {/*<<<<<<<<<<<<<<<<<< Hotel details form containts >>>>>>>>>>>>>>>>>>>>>>>*/}

      <div className="ll">
        {
          hotelData?.data?.length > 0 ?

            <div className={`p-5 bg-white ${addHotel ? 'hidden' : 'block'}`}>
              {hotelData?.data?.map((menuItem) =>{
                return(
                  activeMenu === menuItem.title ? (
                    <div key={menuItem.title}>
                      <div className="ffff">
                        <ManageRoom
                          ModifyCatergoryDataFetch={ModifyCatergoryDataFetch}
                          sendCategory={sendCategory}
                          roomId={roomId}
                          categoryData={hotelData}
                          roomInfo={menuItem}
                        ></ManageRoom>
                      </div>
                    </div>
                  ) : null
                )
              }
               
                // <p className={`text-center font-bold text-gray-400 text-xl py-24 ${addHotel ? 'hidden' : 'block'}`}>Select Your Room</p>
              )}
            </div>
            :
            <p className={`text-center font-bold text-gray-400 text-xl py-24 ${addHotel ? 'hidden' : 'block'}`}>No Room Available!!!</p>
        }
        {addHotel && facilitiesData ? (
          // <AddCategory ModifyCatergoryDataFetch={ModifyCatergoryDataFetch} sendCategory={sendCategory} facilitiesData={facilitiesData} />
          <CreateNewRoom ModifyCatergoryDataFetch={ModifyCatergoryDataFetch} sendCategory={sendCategory} facilitiesData={facilitiesData} />
        ) : null
          // <p className={`text-center font-bold text-gray-400 text-xl py-24 ${addHotel ? 'hidden' : 'block'}`}>No Room Available!!!</p>
        }
      </div>
    </div>

  );
};

export default Menu;
