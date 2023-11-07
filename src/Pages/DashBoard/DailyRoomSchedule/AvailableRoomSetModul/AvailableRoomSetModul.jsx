import React from 'react';
import { MdOutlineWarningAmber } from 'react-icons/md';
import { MdSaveAlt } from 'react-icons/md';
import { MdRoomPreferences } from 'react-icons/md';
import { AiOutlineClose } from 'react-icons/ai';
import Calendar from '../Calender/Calender';

const AvailableRoomSetModul = ({ title, message, closeModal, successAction, successButton, modalData }) => {
    return (
        <div className=''>
            <input type="checkbox" id="confirmation-modal" className="modal-toggle" />
            <div className="modal  ">
                <div className="modal-box calender_modul_box bg-[#fffffff8]">
                    <div className="flex justify-center items-center font-bold text-6xl"><MdRoomPreferences/></div>
                    {/* calander calculate hare  */}
                    <div className="containt">
                        hello
                        <Calendar></Calendar>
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