const HomePage = () => {
  const links = [
    {
      path: '/',
      label: 'Home Page',
    },
    {
      path: '/timer',
      label: 'Time Example',
    },
    {
      path: '/name-changer',
      label: 'NameChanger Example',
    },
  ];

  return (
    <>
      <h1 className="text-center my-12 text-3xl">Home Page</h1>
      <div className="flex flex-col items-start max-w-sm mx-auto gap-4">
        {links.map((link) => (
          <a
            key={link.path}
            className={
              'w-full text-left px-4 py-2 bg-cf-dark-gray hover:bg-cf-dark-red text-white rounded'
            }
            href="/"
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
};
export default HomePage;
