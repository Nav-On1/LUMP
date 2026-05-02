import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

function UsageCalendar() {
  const [month, setMonth] = useState(new Date());

  const daysInMonth = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0
  ).getDate();

  const startDay = new Date(
    month.getFullYear(),
    month.getMonth(),
    1
  ).getDay();

  const days = [];

  for (let i = 0; i < startDay; i++) {
    days.push(null);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d);
  }

  const prevMonth = () => {
    setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <CalendarIcon size={18} className="text-indigo-600" />
          <h3 className="font-bold text-slate-800">
            Usage Calendar
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={prevMonth}>
            <ChevronLeft />
          </button>
          <span className="text-slate-600">
            {month.toLocaleString("default", {
              month: "long",
              year: "numeric"
            })}
          </span>
          <button onClick={nextMonth}>
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 text-center text-sm text-slate-600 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => (
          <div
            key={index}
            className={`h-8 flex items-center justify-center rounded ${
              day
                ? "bg-indigo-100 text-indigo-700"
                : ""
            }`}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}

export default UsageCalendar;
