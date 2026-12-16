import logo from '@/assets/logo.png';
import { Link, NavLink } from 'react-router';

const Header = () => {
  return (
    <>
      <header className="bg-cf-dark-red fixed w-full z-50">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/">
            <img src={logo} alt="" className="my-4 h-16" />
          </Link>

          <nav className="flex gap-4 text-white font-medium">
            <NavLink
              to="/"
              className="text-white hover:underline hover:underline-offset-4"
            >
              Home
            </NavLink>
            <NavLink
              to="/examples"
              className={({ isActive }) =>
                isActive
                  ? 'text-white underline underline-offset-4'
                  : 'text-white hover:underline hover:underline-offset-4'
              }
            >
              Examples
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
