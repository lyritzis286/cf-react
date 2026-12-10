import ClassComponent from './components/ClassComponent.tsx';
import ArrowFunctionComponentWithProps from './components/ArrowFunctionComponentWithProps.tsx';
import ArrowFunctionalComponentWithPropsType from './components/ArrowFunctionalComponentWithPropsType.tsx';
import Card from './components/Card.tsx';
import LayoutWithTitle from '@/components/LayoutWithTitle.tsx';
import UserList from '@/components/UserList.tsx';
import CounterWithoutState from '@/components/CounterWithoutState.tsx';
import FunctionalComponentWithState from '@/components/FunctionalComponentWithState.tsx';
// import Layout from '@/components/Layout.tsx';
import ClassComponentWithState from '@/components/ClassComponentWithState.tsx';
import Counter from '@/components/Counter.tsx';

function App() {
  return (
    <>
      <LayoutWithTitle pageTitle="Home Page">
        <ArrowFunctionComponentWithProps title="I am an Arrow functional component with Props" />

        <ArrowFunctionalComponentWithPropsType
          title="I am an Arrow functional component with Props"
          description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum cumque deserunt inventore minus quaerat sit. A ab accusantium excepturi facere itaque nam neque nesciunt provident repellendus sit totam, veritatis vero.
"
        />
        <Card
          title="I am an Arrow functional component with Props"
          description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci alias aperiam atque blanditiis consectetur consequatur debitis dolores error excepturi facilis fugit harum hic id in ipsa iusto, magnam minima molestias nemo nesciunt numquam odio odit officia placeat possimus quae qui quibusdam quis sed sint sunt voluptate voluptatem voluptatibus! Dolorum, iste."
        >
          <p>This is a Component compositions</p>
          <ClassComponent />
        </Card>
        <UserList />
        <CounterWithoutState />
        <FunctionalComponentWithState />
        <ClassComponentWithState />
        <Counter />
      </LayoutWithTitle>
    </>
  );
}

export default App;
