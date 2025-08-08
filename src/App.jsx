import { useState } from "react";
import "./App.css";

function App() {
  const [counter, setCounter] = useState(10);

  const removeValue = () => {
    setCounter(counter - 1);
  };
  // let counter = 10;

  const addValue = () => {
    if (counter > 20) setCounter(counter + 1);
  };

  return (
    <>
      <h1>Counter</h1>
      <h2>Counter Value: {counter}</h2>

      <button onClick={addValue}>Add Value</button>
      <button onClick={removeValue}>Remove Value</button>
    </>
  );
}

export default App;
