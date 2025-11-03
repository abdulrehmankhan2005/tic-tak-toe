import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import React from "react";
import Game from "./componets/Game";
import Square from "./componets/Square";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Game />
      <Square />
    </>
  );
}

export default App;
