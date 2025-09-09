import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const Stopwatch: React.FC = () => {
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const handleStart = (): void => {
    if (!isRunning) setIsRunning(true);
  };

  function handleStop(): void {
    if (isRunning) setIsRunning(false);
  }

  const handleReset = (): void => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = (time: number): string => {
    const hours = Math.floor(time / 3600000)
      .toString()
      .padStart(2, "0");

    const minutes = Math.floor((time % 3600000) / 60000)
      .toString()
      .padStart(2, "0");

    const seconds = Math.floor((time % 60000) / 1000)
      .toString()
      .padStart(2, "0");

    const milliseconds = Math.floor((time % 1000) / 10)
      .toString()
      .padStart(2, "0");

    return `${hours}:${minutes}:${seconds}.${milliseconds}`;
  };

  return (
    <div className="stopwatch">
      <h1 className="text-black fon">Stopwatch</h1>
      <div className="time-display text-black">{formatTime(time)}</div>
      <div className="controls">
        <button onClick={handleStart} disabled={isRunning}>
          Start
        </button>
        <button onClick={handleStop} disabled={!isRunning}>
          Stop
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
};

export default Stopwatch;
