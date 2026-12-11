import { useState } from 'react';
import CounterButton from '@/components/CounterButton.tsx';
import { useCounter } from '@/hooks/useCounter.ts';

const CounterAdvancedWithCustomHook = () => {
  const { count, lastAction, time, increase, decrease, reset } = useCounter();

  return (
    <>
      <h1 className="text-center text-2xl">Count: {count}</h1>
      <div className={'text-center space-x-4 pt-8'}>
        <CounterButton label={'Increase'} onClick={increase} />
        <CounterButton
          label={'Decrease'}
          onClick={decrease}
          disabled={count === 0}
        />

        <CounterButton
          label={'Reset'}
          onClick={reset}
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
export default CounterAdvancedWithCustomHook;
