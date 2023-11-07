import React, { useState } from 'react';
import './Calendar.css';

function Calendar() {
  const [date, setDate] = useState(new Date());
  const [selectedDates, setSelectedDates] = useState([]);
  const [hoverDate, setHoverDate] = useState(null);
  const [inputDay, setInputDay] = useState('');
  console.log(inputDay)

  const handleDateClick = (clickedDate) => {
    if (selectedDates.includes(clickedDate.toDateString())) {
      setSelectedDates(selectedDates.filter(date => date !== clickedDate.toDateString()));
    } else {
      setSelectedDates([...selectedDates, clickedDate.toDateString()]);
    }
  };

  const handleDateHover = (hoveredDate) => {
    setHoverDate(hoveredDate);
  };

  const handleInputDayChange = (event) => {
    setInputDay(event.target.value);
  };

  const handleInputDaySubmit = () => {
    // const year = date.getFullYear();
    // const month = date.getMonth();
    // const selectedDate = new Date(year, month, inputDay);

    // if (inputDay >= 1 && inputDay <= new Date(year, month + 1, 0).getDate()) {
    //   setDate(selectedDate);
    //   setInputDay('');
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

    const dayClass = `calendar-day flex flex-col  items-center justify-center gap-2 ${isCurrentDateSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''}`;

    days.push(
      <div
        key={i}
        className={dayClass}
        onClick={() => handleDateClick(currentDate)}
        onMouseEnter={() => handleDateHover(currentDate)}
      >
        {i} (02)
      </div>
    );
  }

  for (let i = 0; i < firstDayOfMonth; i++) {
    days.unshift(<div key={`empty-${i}`} className="calendar-empty"></div>);
  }

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button onClick={prevMonth}>Previous</button>
        <h2>{getMonthName(month)} {year}</h2>
        <button onClick={nextMonth}>Next</button>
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
      <div className="day-input mt-3">
        <label>Enter Room:</label>
        <input
        className='input input-info w-52 input-xs'
          type="number"
          min="1"
          max={daysInMonth}
          placeholder='enter room'
          value={inputDay}
          onChange={handleInputDayChange}
        />
        <button className='btn btn-primary btn-xs' onClick={handleInputDaySubmit}>Go to Day</button>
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
