import { Component } from 'react';

type Props = Record<string, never>;
type State = { count: number };

class ClassComponentWithState extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { count: 0 };
  }

  increaseCount = () => {
    this.setState((state) => ({ count: state.count + 1 }));
  };

  render() {
    return (
      <>
        <h1 className="text-center">counter: {this.state.count}</h1>
        <div className="text-center">
          <button
            className="bg-black text-white py-2 px-4"
            onClick={this.increaseCount}
          >
            Increase
          </button>
        </div>
      </>
    );
  }
}

export default ClassComponentWithState;
