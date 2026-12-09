const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <>
      <footer className="bg-cf-dark-gray text-white mt-5">
        <div className="container mx-auto py-8 text-center">
          &copy; {currentYear} Coding Factory. All rigths reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;
