import CounterButton from '@/components/CounterButton.tsx';
import { useEffect, useRef, useState } from 'react';

const StopWatch = () => {
  const [seconds, setSeconds] = useState(0);

  const intervalRef = useRef<number | null>(null);

  const handleStart = () => {
    if (intervalRef.current !== null) {
      return;
    }
    intervalRef.current = window.setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  const handleStop = () => {
    if (intervalRef.current === null) {
      return;
    }
    window.clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <>
      <div className="text-center space-x4 pt-8">
        <h2 className="text-center text-2xl mt-12">Stopwatch: {seconds}</h2>
        <CounterButton label={'Start'} onClick={handleStart} />
        <CounterButton
          label={'Stop'}
          onClick={handleStop}
          addClass="bg-cf-dark-red"
        />
      </div>
    </>
  );
};
export default StopWatch;
