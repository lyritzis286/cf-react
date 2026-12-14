import { type Ref, useRef } from 'react';

interface CustomInputProps {
  placeholder?: string;
  ref?: Ref<HTMLInputElement>;
}

const CustomInput = ({ placeholder, ref }: CustomInputProps) => {
  return (
    <>
      <input
        ref={ref}
        placeholder={placeholder}
        className="px-4 py-2 border border-balck rounded-md"
      />
    </>
  );
};

const LoginForm = () => {
  const emailRef = useRef<HTMLInputElement>(null);

  const handleFocus = () => {
    emailRef.current?.focus();
  };
  return (
    <>
      <div className="text-center space-x-4 mt-24">
        <CustomInput placeholder="Email" ref={emailRef} />
        <button
          onClick={handleFocus}
          className="bg-cf-dark-gray text-white py-2 px-4"
        >
          Focus Email
        </button>
      </div>
    </>
  );
};
export default LoginForm;
