const CounterWithoutState = () => {
  let count = 0;
  const increaseCount = () => {
    count++;
    console.log(count);
  };
  return (
    <>
      <h1 className="text-center">counter: {count}</h1>
      <div className="text-center">
        <button
          className="bg-black text-white py-2 px-4"
          onClick={increaseCount}
        >
          Increase
        </button>
      </div>
    </>
  );
};
export default CounterWithoutState;
