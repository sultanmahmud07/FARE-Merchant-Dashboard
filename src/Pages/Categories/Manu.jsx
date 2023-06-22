import React, { useState, useEffect } from 'react';
import { GoDiffAdded } from 'react-icons/go';
import { CgRemoveR } from 'react-icons/cg';
import axios from 'axios';
import AddCategory from './AddCategory';
import ManageRoom from '../ManageRoom/ManageRoom';
import BASEURL from '../../../Constants';
import Loader from '../Shared/Loader/Loader';

const Menu = ({ roomTitles, sendCategory }) => {
  const [activeMenu, setActiveMenu] = useState(roomTitles[0].title);
  const [addHotel, setAddHotel] = useState(false);
  const [facilitiesData, setFacilitiesData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hotelDataloading, setHotelDataloading] = useState(true);
  const [hotelData, setHotelData] = useState([]);
  const categoryId = sendCategory.id
  // console.log(categoryId)


  useEffect(() => {
    fetchFacilitiesData();
    ModifyCatergoryDataFetch();
  }, [categoryId]);

  const fetchFacilitiesData = async () => {
    try {
      const response = await axios.get(`${BASEURL}/partner/facility`, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + localStorage.getItem('token'),
        },
      });
      setFacilitiesData(response.data);
    } catch (error) {
      console.log(error.response.data);
      throw new Error(error.response.data.message);
    }
  };

  const handleMenuClick = (title) => {
    setActiveMenu(title);
    setAddHotel(false);
  };

  const handleAddHotel = () => {
    setAddHotel(!addHotel);
    setActiveMenu('');
  };


  // <<<<<<<<< Category Data Recived >>>>>>>>>>
  const ModifyCatergoryDataFetch = async () => {
    try {

      const response = await axios.get(`${BASEURL}/partner/room-category/${categoryId}`,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: "Bearer " + localStorage.getItem("token")
          }
        }
      )
      // setLoading(true)
      setHotelData(response?.data)
      setHotelDataloading(false)

      // console.log(response.data)


      return response.data;
    }
    catch (error) {
      console.log(error.response.data)
      throw new Error(error.response.data.message);
    }
  }

  //  console.log(hotelData)    
  // if(loading) {
  //   return <Loader></Loader>
  // }
  return (
    <div className="">
      <div className="bg-[#EDF2F9] pt-1">
        <ul className="flex items-center">
          {
            hotelData?.room_details && <>
              {hotelData.room_details.map((menuItem) => (
                <li
                  key={menuItem.title}
                  className={`p-3  items  font-semibold ${activeMenu === menuItem.title ? 'items_active' : ''
                    }`}
                  onClick={() => handleMenuClick(menuItem.title)}
                >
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
                className="p-4 px-7 text-gray-400 bg-white  font-semibold text-xl cursor-pointer rounded-md rounded-b-none  block ml-3"
              >
                <CgRemoveR />
              </span>
            ) : (
              <span
                onClick={handleAddHotel}
                className="p-1 text-gray-500 font-semibold text-xl cursor-pointer rounded-md shadow-xl block ml-3"
              >
                <GoDiffAdded />
              </span>
            )}
          </li>
        </ul>
      </div>
      {/* Hotel details containts */}
      <div className={`p-5 bg-white ${addHotel ? 'hidden' : 'block'}`}>
        {hotelData?.room_details?.map((menuItem) =>
          activeMenu === menuItem.title ? (
            <div key={menuItem.title}>
              <div className="ffff">
                {/* <p>{menuItem.title}</p> */}
                <ManageRoom categoryData={hotelData} roomInfo={menuItem}></ManageRoom>
              </div>
            </div>
          ) : null
        )}
      </div>
      {addHotel && facilitiesData ? (
        <AddCategory sendCategory={sendCategory} facilitiesData={facilitiesData} />
      ) : null}
    </div>
  );
};

export default Menu;
