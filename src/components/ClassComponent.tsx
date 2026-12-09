import { Component} from "react";
import FunctionalComponent from "./FunctionalComponent.tsx";
import ArrowFunctionalComponent from "./ArrowFunctionalComponent.tsx";

class ClassComponent extends Component{
    render() {
        const title = "The Class Component"
        return (<>

                <h1>{title}</h1>


            </>

            )
    }
}

export default ClassComponent;