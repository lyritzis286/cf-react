// import ClassComponent from './components/ClassComponent.tsx';
// import ArrowFunctionComponentWithProps from './components/ArrowFunctionComponentWithProps.tsx';
// import ArrowFunctionalComponentWithPropsType from './components/ArrowFunctionalComponentWithPropsType.tsx';
// import Card from './components/Card.tsx';
// import LayoutWithTitle from '@/components/LayoutWithTitle.tsx';
// import OnlineStatus from '@/components/OnlineStatus.tsx';
// import AutoRedirect from '@/components/AutoRedirect.tsx';
// import WindowSize from '@/components/WindowSize.tsx';
// import FocusInput from '@/components/FocusInput.tsx';
// import CounterWithRef from '@/components/CounterWithRef.tsx';
// import StopWatch from '@/components/StopWatch.tsx';
// import ChatBot from '@/components/ChatBot.tsx';
// import LoginForm from '@/components/LoginForm.tsx';
// import PreviousValue from '@/components/PreviousValue.tsx';
// import Counter from '@/components/Counter.tsx';
// import CountDown from '@/components/CountDown.tsx';
// import UserList from '@/components/UserList.tsx';
//
// import Counter from '@/components/Counter.tsx';
// import CounterWithMoreStates from '@/components/CounterWithMoreStates.tsx';
// import NameChanger from '@/components/NameChanger.tsx';
// import StateWithArray from '@/components/StateWithArray.tsx';
// import CounterAdvancedWithCustomHook from '@/components/CounterAdvancedWithCustomHook.tsx';
// import NameChangerWithEffect from '@/components/NameChangerWithEffect.tsx';
// import Timer from '@/components/Timer.tsx';

import { Route, Routes } from 'react-router';
import Card from '@/components/Card.tsx';
import Timer from '@/components/Timer.tsx';
import HomePage from '@/pages/HomePage.tsx';
import NameChanger from '@/components/NameChanger.tsx';
import WindowSize from '@/components/WindowSize.tsx';
import Layout from '@/components/Layout.tsx';
import LayoutWithTitle from '@/components/LayoutWithTitle.tsx';
import UserPage from '@/pages/UserPage.tsx';

function App() {
  return (
    <>
      {/*<LayoutWithTitle pageTitle="Home Page">*/}
      {/*  <ArrowFunctionComponentWithProps title="I am an Arrow functional component with Props" />*/}

      {/*  <ArrowFunctionalComponentWithPropsType*/}
      {/*    title="I am an Arrow functional component with Props"*/}
      {/*    description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum cumque deserunt inventore minus quaerat sit. A ab accusantium excepturi facere itaque nam neque nesciunt provident repellendus sit totam, veritatis vero.*/}

      {/*/>*/}
      {/*<Card title="">*/}
      {/*<CounterWithMoreStates />*/}
      {/*<NameChanger />*/}
      {/*<StateWithArray />*/}
      {/*<p>This is a Component compositions</p>*/}
      {/*<ClassComponent />*/}
      {/*<UserList />*/}
      {/*<Counter />*/}
      {/*<CounterAdvancedWithCustomHook />*/}
      {/*<NameChangerWithEffect />*/}
      {/*<Timer />*/}
      {/*<CountDown />*/}
      {/*<OnlineStatus />*/}
      {/*<AutoRedirect />*/}
      {/*<WindowSize />*/}
      {/*<FocusInput />*/}
      {/*<CounterWithRef />*/}
      {/*<StopWatch />*/}
      {/*</Card>*/}
      {/*<ChatBot />*/}
      {/*<LoginForm />*/}
      {/*  <PreviousValue />*/}
      {/*</LayoutWithTitle>*/}

      <LayoutWithTitle pageTitle={'home'}>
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
        </Routes>
      </LayoutWithTitle>
    </>
  );
}

export default App;
