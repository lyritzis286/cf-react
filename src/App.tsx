import { Route, Routes } from 'react-router';
import Timer from '@/components/Timer.tsx';
import HomePage from '@/pages/HomePage.tsx';
import NameChanger from '@/components/NameChanger.tsx';
import WindowSize from '@/components/WindowSize.tsx';
import UserPage from '@/pages/UserPage.tsx';
import NotFoundPage from '@/pages/NotFoundPage.tsx';
import RouterLayout from '@/components/RouterLayout.tsx';
import SearchPage from '@/pages/SearchPage.tsx';
import ControlledInput from '../ControlledInput.tsx';
import UncontrolledInput from '@/components/UncontrolledInput.tsx';
import MultifieldForm from '@/components/MultifieldForm.tsx';
import MultifieldFormWithValidation from '@/components/MultifieldFormWithValidation.tsx';
import MultifieldFormWithZod from '@/components/MultifieldFormWithZod.tsx';
import MultifieldFormWithReactHook from '@/components/MultifieldFormWithReactHook.tsx';

function App() {
  return (
    <>
      <Routes>
        <Route element={<RouterLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="examples">
            {/*http://localhost:5173/examples*/}
            <Route index element={<WindowSize />} />
            {/*http://localhost:5173/examples/timer*/}
            <Route path="timer" element={<Timer />} />
            {/*http://localhost:5173/examples/name-changer*/}
            <Route path="name-changer" element={<NameChanger />} />
            <Route path="controlled-input" element={<ControlledInput />} />
            <Route
              path={'uncontrolled-input'}
              element={<UncontrolledInput />}
            />
            <Route path="multifield-form" element={<MultifieldForm />} />
            <Route
              path="multifield-form-validation"
              element={<MultifieldFormWithValidation />}
            />
            <Route
              path="multifield-form-zod"
              element={<MultifieldFormWithZod />}
            />
            <Route
              path="multifield-form-rhf"
              element={<MultifieldFormWithReactHook />}
            />
          </Route>

          {/*http://localhost:5173/users/15*/}
          <Route path="users">
            <Route path=":userId" element={<UserPage />} />
          </Route>
          <Route path="search" element={<SearchPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
