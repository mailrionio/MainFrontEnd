import { useState } from "react";
import "./time-picker.scss";

interface TimePickerProps {
  onTimeSelect: (time: string, when: string) => void;
  defaultTime?: string;
  defaultWhen?: string;
}

const TimePicker: React.FC<TimePickerProps> = ({
  onTimeSelect,
  defaultTime = "09:40",
  defaultWhen = "AM"
}) => {
  const [selectedTime, setSelectedTime] = useState(defaultTime);
  const [selectedWhen, setSelectedWhen] = useState<string>(defaultWhen);

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = e.target.value;
    const [h] = time.split(':').map(Number);
    const newWhen = h >= 12 ? "PM" : "AM";

    setSelectedTime(time);
    setSelectedWhen(newWhen);
    onTimeSelect(time, newWhen);
  };

  const handleWhenOptionClick = (when: string) => {
    const [h, m] = selectedTime.split(':').map(Number);
    let newH = h % 12; // 0-11

    if (when === "PM") {
      newH += 12;
    }

    const formattedTime = `${String(newH).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

    setSelectedTime(formattedTime);
    setSelectedWhen(when);
    onTimeSelect(formattedTime, when);
  };

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-gray-700 dark:text-gray-300 text-sm font-medium">Time</h3>
      <div className="flex items-center gap-4">
        {/* Time Input */}
        <input
          type="time"
          value={selectedTime}
          onChange={handleTimeChange}
          className="rounded-lg border border-gray-300 bg-white px-4 h-11
            text-base font-medium text-gray-900 hover:border-primary/60 transition-all duration-200
            focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30
            dark:disabled:bg-gray-600 disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed
            dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:disabled:border-transparent"
        />

        {/* AM / PM Selector */}
        <div className="flex p-1 bg-gray-100 dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 transition-colors">
          {["AM", "PM"].map((when) => (
            <button
              key={when}
              type="button"
              onClick={() => handleWhenOptionClick(when)}
              className={`flex justify-center items-center h-9 px-4 rounded-lg font-bold text-xs transition-all duration-200 ${selectedWhen === when
                ? "bg-primary text-white shadow-md shadow-orange-500/20"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                }`}
            >
              {when}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimePicker;
