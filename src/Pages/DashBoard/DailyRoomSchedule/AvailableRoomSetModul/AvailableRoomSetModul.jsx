import React from 'react';
import { MdOutlineWarningAmber } from 'react-icons/md';
import { MdSaveAlt } from 'react-icons/md';
import { MdRoomPreferences } from 'react-icons/md';
import { AiOutlineClose } from 'react-icons/ai';
import Calendar from '../Calender/Calender';

const AvailableRoomSetModul = ({availableRoom, closeModal, successAction, successButton, modalData }) => {
    // console.log(modalData)
    return (
        <div className=''>
            <input type="checkbox" id="confirmation-modal" className="modal-toggle" />
            <div className="modal  ">
                <div className="modal-box calender_modul_box bg-[#fffffff8]">
                    <div className="flex items-center font-bold text-2xl capitalize text-black gap-3 my-2"><span className=""><MdRoomPreferences/></span> <span>{modalData?.title}</span></div>
                    {/* calander calculate hare  */}
                    <div className="containt">
                        <Calendar room={modalData} availableRoom={availableRoom}></Calendar>
                    </div>
                    <div className='flex justify-end items-center py-4 gap-4 w-full'>
                        <button onClick={closeModal} className="btn btn-xs btn-outline btn-success flex items-center gap-1"><AiOutlineClose/>Cancel</button>
                        <label htmlFor="confirmation-modal" onClick={() => successAction(modalData)} className="btn btn-xs btn-outline btn-success flex items-center gap-1"><MdSaveAlt/>{successButton}</label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AvailableRoomSetModul;