import React, { useContext, useState } from 'react';
import './Calendar.css';
import { AiOutlineArrowRight } from 'react-icons/ai';
import { AiOutlineArrowLeft } from 'react-icons/ai';
import { AuthContext } from '../../../../context/AuthProvider';
import AvailablePrice from './AvailablePrice';

function Calendar({ availableRoom, room }) {
    // const [availableRoom, setAvailableRoom] = useState([
    //     {
    //         available: 2,
    //         availableDate: "12/03/2024",
    //     },
    //     {
    //         available: 2,
    //         availableDate: "13/03/2024",
    //     },
    //     {
    //         available: 2,
    //         availableDate: "14/03/2024",
    //     },
    //     {
    //         available: 5,
    //         availableDate: "17/03/2024",
    //     },
    // ])
    const [date, setDate] = useState(new Date());
    const { selectedDates, setSelectedDates } = useContext(AuthContext)
    const { selectedRoom, setSelectedRoom } = useContext(AuthContext)
    const [hoverDate, setHoverDate] = useState(null);

    const handleDateClick = (clickedDate, matchedAvailability) => {
        setSelectedRoom(matchedAvailability)
        if (selectedDates.includes(clickedDate.toDateString())) {
            setSelectedDates(selectedDates.filter(date => date !== clickedDate.toDateString()));
        } else {
            setSelectedDates([...selectedDates, clickedDate.toDateString()]);
        }
    };

    const handleDateHover = (hoveredDate) => {
        setHoverDate(hoveredDate);
    };
    const month = date.getMonth();
    const year = date.getFullYear();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const days = [];

    // Preprocess availability data
    const availabilityMap = {};
    availableRoom?.forEach(roomData => {
        const availableDateParts = roomData.availableDate.split('/');
        const availableDate = new Date(availableDateParts[2], availableDateParts[1] - 1, availableDateParts[0]);
        const formattedDate = `${availableDate.getDate()}/${availableDate.getMonth() + 1}/${availableDate.getFullYear()}`;
        if (!availabilityMap[formattedDate]) {
            availabilityMap[formattedDate] = roomData.available;
        } else {
            availabilityMap[formattedDate] += roomData.available;
        }
    });

    // Render calendar
    // Render calendar
    for (let i = 1; i <= daysInMonth; i++) {
        const currentDate = new Date(year, month, i);
        const isCurrentDateSelected = selectedDates.includes(currentDate.toDateString());
        const isHovered = hoverDate && hoverDate.toDateString() === currentDate.toDateString();
        // console.log(`${currentDate.getDate()}/${currentDate.getMonth() + 1}/${currentDate.getFullYear()}`);

        const dayClass = `calendar-day flex flex-col  items-center justify-center  ${isCurrentDateSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''}`;
        const matchedAvailability = availableRoom?.find(roomData => {
            const availableDateParts = roomData.availableDate.split('/');
            const availableDate = new Date(availableDateParts[2], availableDateParts[1] - 1, availableDateParts[0]);
            return currentDate.getTime() === availableDate.getTime();
        });
        // console.log(matchedAvailability)
        days.push(
            <div
                key={i}
                className={dayClass}
                onClick={() => handleDateClick(currentDate, matchedAvailability)} // Pass matchedAvailability as an argument
                onMouseEnter={() => handleDateHover(currentDate)}
            >
                <span className='font-semibold'>{i}</span>
                {matchedAvailability && <span key={`${i}-available`} id='available' className='text-blue-500'> ({matchedAvailability.available}) </span>}
            </div>
        );
    }


    for (let i = 0; i < firstDayOfMonth; i++) {
        days.unshift(<div key={`empty-${i}`} className="calendar-empty"></div>);
    }
    // console.log(selectedRoom)
    return (
        <div className="calendar">
            <div className="calendar-header">
                <button className='btn btn-xs btn-outline btn-success' onClick={prevMonth}><AiOutlineArrowLeft /> Previous </button>
                <h2>{getMonthName(month)} {year}</h2>
                <button className='btn btn-xs btn-outline btn-success' onClick={nextMonth}>Next <AiOutlineArrowRight /></button>
            </div>
            <div className="calendar-grid">
                <div className="calendar-day-of-week">Sun</div>
                <div className="calendar-day-of-week">Mon</div>
                <div className="calendar-day-of-week">Tue</div>
                <div className="calendar-day-of-week">Wed</div>
                <div className="calendar-day-of-week">Thu</div>
                <div className="calendar-day-of-week">Fri</div>
                <div className="calendar-day-of-week">Sat</div>
                {days}
            </div>

            <div className="my-2">
                {
                    selectedRoom &&
                    <div className="grid grid-cols-3  font-semibold text-sm my-2">
                        <p className='flex items-center justify-start gap-2'>
                            <span className=' text-start'>Date:</span>
                            <span className='text-blue-500'>{selectedRoom?.availableDate}</span>
                        </p>
                        <p className='flex items-center justify-start gap-2'>
                            <span className=' text-start'>Available:</span>
                            <span className='text-blue-500'>{selectedRoom?.available}</span>
                        </p>
                        <p className='flex items-center justify-start gap-2'>
                            <span className=' text-start'>Base price:</span>
                            <span className='text-blue-500'>{selectedRoom?.basePrices}</span>
                        </p>
                        <p className='flex items-center justify-start gap-2'>
                            <span className=' text-start'>Discount:</span>
                            <span className='text-blue-500'>{selectedRoom?.discValues}</span>
                        </p>
                        <p className='flex items-center justify-start gap-2'>
                            <span className=' text-start'>Net price:</span>
                            <span className='text-blue-500'>{selectedRoom?.price}</span>
                        </p>
                    </div>
                }
                <div className="flex items-center justify-between ">
                    <h4 className='text-sm font-semibold'>SELECTED DATE:</h4>
                    <span onClick={() => setSelectedDates([])} className='cursor-pointer text-yellow-400 text-xs font-semibold'>Refresh</span>
                </div>
                <div className="date_container flex gap-3 gap-y-1 justify-center items-center flex-wrap border-2 border-green-500 rounded-md p-4 ">
                    {
                        selectedDates?.map((date, i) => {
                            console.log()
                            return (<span className='font-semibold text-black' key={i}>{date},</span>)
                        })
                    }
                </div>
            </div>
            {/* <div className="day-input mt-3">
                <label>Available room:</label>
                <input
                    className='input input-info w-52 input-xs'
                    type="number"
                    min="1"
                    max={daysInMonth}
                    placeholder='enter room'
                    //   value={inputDay}
                    defaultValue={room}
                    onChange={handleinputDayChange}
                />
            </div> */}
            <AvailablePrice selectedRoom={selectedRoom} daysInMonth={daysInMonth}></AvailablePrice>
        </div>
    );

    function getMonthName(month) {
        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        return monthNames[month];
    }

    function prevMonth() {
        setDate(new Date(date.getFullYear(), date.getMonth() - 1));
    }

    function nextMonth() {
        setDate(new Date(date.getFullYear(), date.getMonth() + 1));
    }
}

export default Calendar;
