import React, { useState } from 'react';
import './Calendar.css';
import { AiOutlineArrowRight } from 'react-icons/ai';
import { AiOutlineArrowLeft } from 'react-icons/ai';

function Calendar() {
    const [date, setDate] = useState(new Date());
    const [selectedDates, setSelectedDates] = useState([]);
    const [room, setRoom] = useState("02");
    const [hoverDate, setHoverDate] = useState(null);
    const [inputDay, setinputDay] = useState('');
    console.log(selectedDates)

    const handleDateClick = (clickedDate, room) => {
        console.log("room:", room)
        if (selectedDates.includes(clickedDate.toDateString())) {
            setSelectedDates(selectedDates.filter(date => date !== clickedDate.toDateString()));
        } else {
            setSelectedDates([...selectedDates, clickedDate.toDateString()]);
        }
    };

    const handleDateHover = (hoveredDate) => {
        setHoverDate(hoveredDate);
    };

    const handleinputDayChange = (event) => {
        setinputDay(event.target.value);
    };

    const handleinputDaySubmit = () => {
        // const year = date.getFullYear();
        // const month = date.getMonth();
        // const selectedDate = new Date(year, month, inputDay);

        // if (inputDay >= 1 && inputDay <= new Date(year, month + 1, 0).getDate()) {
        //   setDate(selectedDate);
        //   setinputDay('');
        // } else {
        //   alert('Invalid day. Please enter a valid day.');
        // }
        alert('Invalid day. Please enter a valid day.');
    };

    const month = date.getMonth();
    const year = date.getFullYear();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    const days = [];
    for (let i = 1; i <= daysInMonth; i++) {
        const currentDate = new Date(year, month, i);
        const isCurrentDateSelected = selectedDates.includes(currentDate.toDateString());
        const isHovered = hoverDate && hoverDate.toDateString() === currentDate.toDateString();

        const dayClass = `calendar-day flex flex-col  items-center justify-center  ${isCurrentDateSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''}`;

        days.push(
            <div
                key={i}
                className={dayClass}
                onClick={() => handleDateClick(currentDate, room)}
                onMouseEnter={() => handleDateHover(currentDate)}
            >
                <span className='font-semibold'>{i}</span>
                <span className='text-blue-500'>(02)</span>
            </div>
        );
    }

    for (let i = 0; i < firstDayOfMonth; i++) {
        days.unshift(<div key={`empty-${i}`} className="calendar-empty"></div>);
    }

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
            
            <div className="date_container flex gap-3 justify-center items-center mt-3 flex-wrap">
                {
                    selectedDates?.map((date, i) => {
                        console.log()
                        return (<span key={i}>{date},</span>)
                    })
                }
            </div>
            <div className="day-input mt-3">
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
                {/* <button className='btn btn-primary btn-xs' onClick={handleinputDaySubmit}>Go to Day</button> */}
            </div>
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
