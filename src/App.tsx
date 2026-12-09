import ClassComponent from "./components/ClassComponent.tsx";
import ArrowFunctionComponentWithProps from "./components/ArrowFunctionComponentWithProps.tsx";
import FunctionalComponent from "./components/FunctionalComponent.tsx";
import ArrowFunctionalComponent from "./components/ArrowFunctionalComponent.tsx";
import ArrowFunctionalComponentWithPropsType from "./components/ArrowFunctionalComponentWithPropsType.tsx";

function App() {


  return (
      <>
          <ClassComponent/>
          <ArrowFunctionComponentWithProps title="I am an Arrow functional component with Props"/>
          <ArrowFunctionalComponent />
          <FunctionalComponent />
          <ArrowFunctionalComponentWithPropsType
          title="I am an Arrow functional component with Props"
          description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum cumque deserunt inventore minus quaerat sit. A ab accusantium excepturi facere itaque nam neque nesciunt provident repellendus sit totam, veritatis vero.
"/>
      </>
  )
}

export default App
