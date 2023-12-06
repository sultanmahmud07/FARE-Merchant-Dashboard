import React, { useState } from 'react';
import { MdOutlineWarningAmber } from 'react-icons/md';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { AiOutlineClose } from 'react-icons/ai';
import { IoMdRefresh } from 'react-icons/io';

const CategoryDeleteConfirmation = ({ title, message, closeModal, successAction, successButton, modalData }) => {
    const [confirmText, setConfirmText] = useState(generateRandomText());
    const [confirmTextValue, setConfirmTextValue] = useState("");

    function generateRandomText() {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let randomText = '';

        for (let i = 0; i < 8; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            randomText += characters.charAt(randomIndex);
        }

        return randomText;
    }

    const isConfirmTextEqual = confirmText === confirmTextValue;

    const handleRefreshClick = () => {
        setConfirmText(generateRandomText());
    };

    return (
        <div className=''>
            <input type="checkbox" id="confirmation-modal" className="modal-toggle" />
            <div className="modal text-center ">
                <div className="modal-box bg-[#fffffff8]">
                    <div className="flex justify-center items-center text-yellow-200 font-bold text-6xl"><MdOutlineWarningAmber /></div>
                    <h3 className="font-bold text-xl text-[#44A0D8]">{title}</h3>
                    <p className="py-2">{message}</p>
                    <div className="text_box flex justify-center items-center flex-col">
                        <label className="label flex gap-3 items-center">
                            <h2 id='random_text' className='text-4xl font-bold text-center text-gray-200'>{confirmText}</h2>
                            <span id='ReGanarate' className='text-2xl font-semibold cursor-pointer' onClick={handleRefreshClick}><IoMdRefresh /></span>
                        </label>
                        <input onChange={(e) => setConfirmTextValue(e.target.value)} type="text" placeholder="Write the top text here" className="focus:outline-none bg-green-100 input-sm input-bordered w-1/2" />
                    </div>
                    <div className='flex justify-end items-center py-4 gap-4 w-full'>
                        <button onClick={closeModal} className="btn btn-xs btn-outline btn-success flex items-center gap-1"><AiOutlineClose />Cancel</button>
                        {isConfirmTextEqual ? (
                            <label htmlFor="confirmation-modal" onClick={() => successAction(modalData)} className="btn btn-xs btn-outline btn-error flex items-center gap-1"><RiDeleteBin6Line />{successButton}</label>
                        ) : (
                            <label className="btn btn-xs btn-outline btn-error flex items-center gap-1 cursor-wait" disabled><RiDeleteBin6Line />{successButton}</label>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CategoryDeleteConfirmation;
