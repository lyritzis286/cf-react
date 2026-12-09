import Header from '@/components/Header.tsx';
import Footer from '@/components/Footer';
interface LayoutProps {
  children?: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <Header />
      <div className="container mx-auto min-h-95vh pt-24">{children}</div>
      <Footer />
    </>
  );
};
export default Layout;
