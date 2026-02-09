import "./App.css";
import UsePageWidth from "./UsePageWidth";
// import { useState } from "react";
// import SumListComponent from "./SumListComponent";
// import ListComponent from "./ListComponent";

function App() {
  // const [numbers, setNumbers] = useState([1, 2, 3, 4, 5]);

  // const addNumber = () =>
  //   setNumbers((n) => [...n, Math.floor(Math.random() * 10)]);
  // const reset = () => setNumbers([1, 2, 3, 4, 5]);

  const width = UsePageWidth();

  return (
    <div className="App">
      <header className="App-header">
        {/* <SumListComponent numbers={numbers} />
        <button onClick={addNumber} className="App-add">
          Add number
        </button>
        <button onClick={reset} className="App-reset">
          Reset
        </button> */}

        {/* <ListComponent /> */}

        <h1>Current page width: {width}px</h1>
      </header>
    </div>
  );
}

export default App;
