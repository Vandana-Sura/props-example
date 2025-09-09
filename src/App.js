import React from "react";
import Greeting from "./components/Greeting";

function App() {
  return (
    <div>
      <h1>Props Example</h1>
      {/* Passing data to child component */}
      <Greeting message="Hello React! Welcome to Props Example " />
    </div>
  );
}

export default App;