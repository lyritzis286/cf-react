import { useParams } from 'react-router';

const UserPage = () => {
  const { userId } = useParams();

  return (
    <>
      <h1 className="text-center mt-8">User with id: {userId}</h1>
    </>
  );
};
export default UserPage;
