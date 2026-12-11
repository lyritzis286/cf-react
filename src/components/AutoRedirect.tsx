import { useEffect } from 'react';

const AutoRedirect = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      document.location = 'https://google.com';
    }, 5000);
    return () => {
      clearTimeout(timer);
    };
  }, []);
  return (
    <>
      <h1 className="text-center text-xl">
        You will be redirected in 5 seconds
      </h1>
    </>
  );
};
export default AutoRedirect;
