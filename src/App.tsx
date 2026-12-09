import ClassComponent from "./components/ClassComponent.tsx";
import ArrowFunctionComponentWithProps from "./components/ArrowFunctionComponentWithProps.tsx";
import FunctionalComponent from "./components/FunctionalComponent.tsx";
import ArrowFunctionalComponent from "./components/ArrowFunctionalComponent.tsx";

function App() {


  return (
      <>
          <ClassComponent/>
          <ArrowFunctionComponentWithProps title="I am an Arrow functional component with Props"/>
          <ArrowFunctionalComponent />
          <FunctionalComponent />


      </>
  )
}

export default App
