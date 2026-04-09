 import React, { useState } from "react";
import "./Calendar.css";

const Calendar = () => {
  const today = new Date();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  // Change month
  const changeMonth = (dir) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(month + dir);
    setCurrentDate(newDate);

    // reset selection
    setStartDate(null);
    setEndDate(null);
  };

  // Click logic
  const handleClick = (day) => {
    if (!startDate) {
      setStartDate(day);
    } else if (!endDate) {
      if (day < startDate) {
        setEndDate(startDate);
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    } else {
      setStartDate(day);
      setEndDate(null);
    }
  };

  // Range highlight
  const isInRange = (day) => {
    return startDate && endDate && day > startDate && day < endDate;
  };

  return (
    <div className="calendar">
      {/* Header */}
      <div className="header">
        <button onClick={() => changeMonth(-1)}>⬅</button>

        <h2>
          {currentDate.toLocaleString("default", { month: "long" })} {year}
        </h2>

        <button onClick={() => changeMonth(1)}>➡</button>
      </div>

      {/* Day Names */}
      <div className="days">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="day-name">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid">
        {/* Empty slots */}
        {[...Array(firstDay)].map((_, i) => (
          <div key={"empty" + i}></div>
        ))}

        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;

          return (
            <div
              key={i}
              title="Click to select"
              className={`day clickable
                ${day === startDate ? "start" : ""}
                ${day === endDate ? "end" : ""}
                ${isInRange(day) ? "range" : ""}
                ${
                  day === today.getDate() &&
                  month === today.getMonth() &&
                  year === today.getFullYear()
                    ? "today"
                    : ""
                }
              `}
              onClick={() => handleClick(day)}
            >
              {day}
            </div>
          );
        })}
      </div>

      {/* Reset */}
      <div className="reset">
        <button
          className="reset-btn"
          onClick={() => {
            setStartDate(null);
            setEndDate(null);
          }}
        >
          Reset Selection
        </button>
      </div>
    </div>
  );
};
export default Calendar;