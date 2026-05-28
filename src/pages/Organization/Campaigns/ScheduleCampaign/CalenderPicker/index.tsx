import { FaCaretLeft, FaCaretRight } from "react-icons/fa";
import React, { useState } from "react";
import "./calender.scss";
import { cn } from "@/helpers/utils";

interface CalenderPickerProps {
  onSelectDate: (formattedDate: string) => void;
}

const CalendarPicker: React.FC<CalenderPickerProps> = ({ onSelectDate }) => {
  const [date, setDate] = useState<Date>(new Date());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const handlePreviousMonth = () => {
    setDate(new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
  };

  const handleNextMonth = () => {
    setDate(new Date(date.getFullYear(), date.getMonth() + 1, date.getDate()));
  };

  const daysInMonth = new Date(
    date.getFullYear(),
    date.getMonth() + 1,
    0
  ).getDate();
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const currentMonthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const handleDayClick = (day: number) => {
    if (onSelectDate) {
      onSelectDate(day.toString());
    }
  };

  function ordinal_suffix_of(i: number): string {
    let j = i % 10,
      k = i % 100;
    if (j === 1 && k !== 11) {
      return i + "st";
    }
    if (j === 2 && k !== 12) {
      return i + "nd";
    }
    if (j === 3 && k !== 13) {
      return i + "rd";
    }
    return i + "th";
  }

  return (
    <div className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-700">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <button
          type="button"
          onClick={handlePreviousMonth}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-400 transition-colors"
        >
          <FaCaretLeft className="text-xl" />
        </button>
        <div className="text-primary dark:text-orange-500 text-base font-bold">
          {date.toLocaleString('default', { month: 'long' })} {date.getFullYear()}
        </div>
        <button
          type="button"
          onClick={handleNextMonth}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-400 transition-colors"
        >
          <FaCaretRight className="text-xl" />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-col w-full">
        {/* Days of Week */}
        <div className="grid grid-cols-7 mb-2">
          {daysOfWeek.map((day) => (
            <div
              key={day}
              className="text-gray-400 dark:text-gray-500 text-[11px] font-bold text-center uppercase tracking-wider"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-1">
          {currentMonthDays.map((day) => {
            const currentDayDate = new Date(date.getFullYear(), date.getMonth(), day);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const isPast = currentDayDate < today;
            const isSelected = selectedDay === day;
            const isToday = currentDayDate.getTime() === today.getTime();

            return (
              <div
                key={day}
                onClick={() => {
                  if (!isPast) {
                    setSelectedDay(day);
                    handleDayClick(day);
                  }
                }}
                className={cn("flex justify-center items-center h-10 w-10 rounded-xl text-sm font-medium select-none cursor-pointer transition-all duration-200 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300", isPast
                  && 'text-gray-300 dark:text-gray-700 cursor-not-allowed hover:bg-transparent!', isSelected
                && 'bg-primary text-white')}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CalendarPicker;
