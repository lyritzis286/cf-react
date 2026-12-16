import Header from '@/components/Header.tsx';
import Footer from '@/components/Footer.tsx';
import { Outlet } from 'react-router';

const RouterLayout = () => {
  return (
    <>
      <Header />
      <div className="container mx-auto min-h-[95vh] pt-36">
        <Outlet />
      </div>
      <Footer />
    </>
  );
};
export default RouterLayout;
