import { useEffect, useState } from 'react';

const Timer = () => {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setSeconds((seconds) => seconds + 1);
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [running]);

  const handlerStart = () => setRunning(true);
  const handlerEnd = () => setRunning(false);
  const handlerReset = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <>
      <div className="text-center">
        <h2 className="text-2xl mb-8">Timer: {seconds} seconds</h2>
        <div className="space-x-4">
          <button
            className="px-4 py-2  bg-green-500 text-white rounded"
            onClick={handlerStart}
          >
            Start
          </button>
          <button
            className="px-4 py-2  bg-red-950 text-white rounded"
            onClick={handlerEnd}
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
export default Timer;
