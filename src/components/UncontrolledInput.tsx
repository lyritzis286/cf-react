import { useRef } from 'react';

const UncontrolledInput = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const handleClick = () => {
    alert(`Value ${inputRef.current?.value}`);
  };

  return (
    <>
      <div className="text-center space-x-2">
        <input
          ref={inputRef}
          type="text"
          className="border rounded px-4 py-4"
        />
        <button
          onClick={handleClick}
          className="bg-cf-dark-red text-white px-4 py-2 rounded "
        >
          Show Value
        </button>
        p.text
      </div>
    </>
  );
};
export default UncontrolledInput;
