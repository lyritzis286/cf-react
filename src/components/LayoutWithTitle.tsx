import Header from '@/components/Header.tsx';
import Footer from '@/components/Footer';
interface LayoutProps {
  children: React.ReactNode;
  pageTitle: string;
}

const Layout = ({ children, pageTitle }: LayoutProps) => {
  return (
    <>
      <Header />
      <div className=" py-2 bg-cf-gray text-white pt-24 text-center">
        {pageTitle}
      </div>
      <main className="container mx-auto min-h-[95vh] pt-24">{children}</main>

      <Footer />
    </>
  );
};
export default Layout;
