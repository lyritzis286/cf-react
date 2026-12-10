import { useState } from 'react';

const NameChanger = () => {
  const [name, setName] = useState('');
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };
  return (
    <>
      <h1 className="text-center text-xl">Hello, {name || 'Stranger'}</h1>
      <div className="text-center mt-4">
        <input
          type="text"
          placeholder="Enter your Name"
          className={'border-2 py-2 px-4'}
          onChange={handleChange}
          value={name}
        />
      </div>
    </>
  );
};
export default NameChanger;
