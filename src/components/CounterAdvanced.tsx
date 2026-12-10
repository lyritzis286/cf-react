import { useState } from 'react';
import CounterButton from '@/components/CounterButton.tsx';
import Counter from '@/components/Counter.tsx';

type CounterState = {
  count: number;
  lastAction: string;
  time: string;
};

const CounterAdvanced = () => {
  // const [count, setCount] = useState(0);
  // const [lastAction, setLastAction] = useState('');
  // const [time, setTime] = useState('');

  const [state, setState] = useState<CounterState>({
    count: 0,
    lastAction: '',
    time: '',
  });

  const getCurrentTime = () => new Date().toLocaleTimeString();

  const increaseCount = () => {
    // setCount(count + 1);
    // setLastAction('Increase');
    // setTime(getCurrentTime());
    setState({
      count: state.count + 1,
      lastAction: 'Increase',
      time: getCurrentTime(),
    });
  };
  const decreaseCount = () => {
    if (state.count > 0) {
      setState({
        count: state.count - 1,
        lastAction: 'Deacrease',
        time: getCurrentTime(),
      });
    }
  };
  const resetCount = () => {
    setState({
      count: 0,
      lastAction: 'Reset',
      time: getCurrentTime(),
    });
  };

  return (
    <>
      <h1 className="text-center text-2xl">Count: {state.count}</h1>
      <div className={'text-center space-x-4 pt-8'}>
        <CounterButton label={'Increase'} onClick={increaseCount} />
        <CounterButton
          label={'Decrease'}
          onClick={decreaseCount}
          disabled={state.count === 0}
        />

        <CounterButton
          label={'Reset'}
          onClick={resetCount}
          disabled={state.count === 0}
          addClass="bg-cf-dark-red"
        />
      </div>
      <p className="text-center text-cf-dark-gray pt-8">
        Last Change: <strong>{state.lastAction || '  -'}</strong> at:
        <strong>{state.time || '  -'}</strong>
      </p>
    </>
  );
};
export default CounterAdvanced;
