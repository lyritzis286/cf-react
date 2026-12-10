import { useState } from 'react';
import CounterButton from '@/components/CounterButton.tsx';
const Counter = () => {
  const [count, setCount] = useState(0);
  const increaseCount = () => {
    setCount(count + 1);
  };
  const decreaseCount = () => {
    if (count > 0) {
      setCount(count - 1);
    } else {
      setCount(0);
    }
  };
  const resetCount = () => {
    setCount(0);
  };

  return (
    <>
      <h1 className="text-center text-2xl">Count: {count}</h1>
      <div className={'text-center space-x-4 pt-8'}>
        <CounterButton label={'Increase'} onClick={increaseCount} />
        <CounterButton
          label={'Decrease'}
          onClick={decreaseCount}
          disabled={count === 0}
        />

        <CounterButton
          label={'Reset'}
          onClick={resetCount}
          disabled={count === 0}
          addClass="bg-cf-dark-red"
        />
      </div>
    </>
  );
};
export default Counter;
