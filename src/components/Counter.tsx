import { useState } from 'react';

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
      <div className="text-center space-x-4 pt-8">
        <button
          className="bg-black text-white py-2 px-4"
          onClick={increaseCount}
        >
          Increase
        </button>
        <button
          className="bg-black text-white py-2 px-4"
          onClick={decreaseCount}
        >
          Decrease
        </button>
        <button
          className="bg-cf-dark-red text-white py-2 px-4"
          onClick={resetCount}
        >
          Reset
        </button>
      </div>
    </>
  );
};
export default Counter;
