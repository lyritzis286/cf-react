import { useEffect, useState } from 'react';

const OnlineStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useEffect(() => {
    const handler = () => setIsOnline(navigator.onLine);
    console.log('online', isOnline);
    const pollingId = setInterval(handler, 5000);
    window.addEventListener('online', handler);
    window.addEventListener('offline', handler);
    return () => {
      clearInterval(pollingId);
      window.removeEventListener('online', handler);
      window.removeEventListener('offline', handler);
    };
  }, [isOnline]);

  return (
    <>
      <div
        className={`max-w-md mx-auto p-4 rounded text-white text-center ${isOnline ? 'bg-green-500' : 'bg-red-950'}`}
      >
        {isOnline ? 'You are online!' : 'You are offline!'}
      </div>
    </>
  );
};
export default OnlineStatus;
