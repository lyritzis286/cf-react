import { Link } from 'react-router';

const HomePage = () => {
  const links = [
    {
      path: '/',
      label: 'Home Page',
    },
    {
      path: '/examples/timer',
      label: 'Timer Example',
    },
    {
      path: '/examples/name-changer',
      label: 'NameChanger Example',
    },
    {
      path: '/examples',
      label: 'Examples',
    },
  ];

  return (
    <>
      <h1 className="text-center my-12 text-3xl">Home Page</h1>
      <div className="flex flex-col items-start max-w-sm mx-auto gap-4">
        {links.map((link) => (
          <Link
            key={link.path}
            className={
              'w-full text-left px-4 py-2 bg-cf-dark-gray hover:bg-cf-dark-red text-white rounded'
            }
            to={link.path}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </>
  );
};
export default HomePage;
