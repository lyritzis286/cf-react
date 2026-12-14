import CounterButton from '@/components/CounterButton.tsx';
import { useEffect, useRef, useState } from 'react';

const PreviousValue = () => {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef<number | null>(null);

  useEffect(() => {
    prevCountRef.current = count;
    console.log('prevCountRef: ', count);
  }, [count]);
  return (
    <>
      <div className="text-center pt-12">
        <h1 className="text-2xl mb-4">Value: {count}</h1>
        <h2 className="text-xl mb-5">
          Previous Value: {prevCountRef.current ?? '-'}
        </h2>
        <CounterButton
          label={'Increase'}
          onClick={() => setCount((prev) => prev + 1)}
        />
      </div>
    </>
  );
};
export default PreviousValue;
