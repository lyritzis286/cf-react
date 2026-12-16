import { matchPath, Route, Routes, useLocation } from 'react-router';
import Timer from '@/components/Timer.tsx';
import HomePage from '@/pages/HomePage.tsx';
import NameChanger from '@/components/NameChanger.tsx';
import WindowSize from '@/components/WindowSize.tsx';
import LayoutWithTitle from '@/components/LayoutWithTitle.tsx';
import UserPage from '@/pages/UserPage.tsx';
import NotFoundPage from '@/pages/NotFoundPage.tsx';

const pageTitles: { path: string; label: string }[] = [
  { path: '/', label: 'Home Page' },
  { path: '/examples', label: 'Examples' },
  { path: '/examples/timer', label: 'Timer Example' },
  { path: '/examples/name-changer', label: 'NameChanger Example' },
  { path: '/users/:userId', label: 'User Page' },
];

function getPageTitle(pathname: string): string {
  const match = pageTitles.find((route) => matchPath(route.path, pathname));
  return match?.label ?? 'Not Found';
}

function App() {
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);
  return (
    <>
      <LayoutWithTitle pageTitle={pageTitle}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="examples">
            {/*http://localhost:5173/examples*/}
            <Route index element={<WindowSize />} />
            {/*http://localhost:5173/examples/timer*/}
            <Route path="timer" element={<Timer />} />
            {/*http://localhost:5173/examples/name-changer*/}
            <Route path="name-changer" element={<NameChanger />} />
          </Route>

          {/*http://localhost:5173/users/15*/}
          <Route path="users">
            <Route path=":userId" element={<UserPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </LayoutWithTitle>
    </>
  );
}

export default App;
