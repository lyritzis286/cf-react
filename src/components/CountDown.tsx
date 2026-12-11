import { useEffect, useState } from 'react';

const CountDown = () => {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(10);

  useEffect(() => {
    if (!running || seconds <= 0) return;

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [running]);

  const handlerStart = () => setRunning(true);
  const handlerEnd = () => setRunning(false);
  const handlerReset = () => {
    setRunning(false);
    setSeconds(10);
  };

  return (
    <>
      <div className="text-center">
        <h2 className="text-2xl mb-8">Countdown: {seconds} seconds</h2>
        <div className="space-x-4">
          <button
            className="px-4 py-2  bg-green-500 text-white rounded"
            onClick={handlerStart}
            disabled={running || seconds === 0}
          >
            Start
          </button>
          <button
            className="px-4 py-2  bg-red-950 disabled:opacity-70 text-white rounded"
            onClick={handlerEnd}
            disabled={!running}
          >
            Stop
          </button>
          <button
            className="px-4 py-2 bg-cf-dark-gray text-white rounded"
            onClick={handlerReset}
          >
            Reset
          </button>
        </div>
      </div>
    </>
  );
};
export default CountDown;
