import { useState } from 'react';
import CounterButton from '@/components/CounterButton.tsx';

const CounterWithMoreStates = () => {
  const [count, setCount] = useState(0);
  const [lastAction, setLastAction] = useState('');
  const [time, setTime] = useState('');

  const getCurrentTime = () => new Date().toLocaleTimeString();

  const increaseCount = () => {
    setCount(count + 1);
    setLastAction('Increase');
    setTime(getCurrentTime());
  };
  const decreaseCount = () => {
    if (count > 0) {
      setCount(count - 1);
      setLastAction('Decrease');
      setTime(getCurrentTime());
    }
  };
  const resetCount = () => {
    setCount(0);
    setLastAction('Reset');
    setTime(getCurrentTime());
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
      <p className="text-center text-cf-dark-gray pt-8">
        Last Change: <strong>{lastAction || '  -'}</strong> at:
        <strong>{time || '  -'}</strong>
      </p>
    </>
  );
};
export default CounterWithMoreStates;
