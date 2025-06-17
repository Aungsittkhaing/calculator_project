import React, { useContext, useState } from "react";
import Button from "./components/Button";
import Input from "./components/Input";
import Output from "./components/Output";
import "./index.css";
import ThemeContextProvider from "./context/ThemeContext";
const App = ({ data }) => {
  const [input, setInputValue] = useState(0);
  const [output, setOutputValue] = useState(0);

  const contextData = useContext(ThemeContextProvider);
  console.log(contextData);

  function eventHandler(value) {
    if (value == "C") {
      setInputValue(0);
      setOutputValue(0);
    } else if (value == "Back") {
      //[1,2,0,0] => 4 -> start -> 0 -> end -> 3
      // setInputValue(input.slice(0, input.length - 1));
      if (input !== 0) {
        input.length == 1
          ? setInputValue(0)
          : setInputValue(input.slice(0, input.length - 1));
      }
    } else if (value == "=") {
      setOutputValue(eval(input));
      setInputValue(0);
    } else {
      input == 0 ? setInputValue(value) : setInputValue(input + value);
    }
  }
  return (
    <div className="container">
      <div className="containerFrame">
        <Output output={output} />
        <Input input={input} />
        <Button eventHandler={eventHandler} />
      </div>
    </div>
  );
};

export default App;
