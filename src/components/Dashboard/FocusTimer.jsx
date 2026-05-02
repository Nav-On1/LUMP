import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Zap } from "lucide-react";

function FocusTimer() {
  const [time, setTime] = useState(25 * 60); // 25 minutes
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((t) => t - 1);
      }, 1000);
    }

    if (time === 0) {
      setIsRunning(false);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, time]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const resetTimer = () => {
    setTime(25 * 60);
    setIsRunning(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="text-indigo-600" size={18} />
        <h3 className="font-bold text-slate-800">
          Focus Timer
        </h3>
      </div>

      <div className="text-4xl font-bold text-center text-slate-800 mb-6">
        {minutes}:{seconds.toString().padStart(2, "0")}
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="p-3 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition"
        >
          {isRunning ? <Pause size={18} /> : <Play size={18} />}
        </button>

        <button
          onClick={resetTimer}
          className="p-3 rounded-full bg-slate-200 text-slate-700 hover:bg-slate-300 transition"
        >
          <RotateCcw size={18} />
        </button>
      </div>
    </div>
  );
}

export default FocusTimer;
