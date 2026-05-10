import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Text display="Harry" />
      <Text display="Potter" />
    </>
  );
}

function Text({ display }) {
  return (
    <>
      <div>
        <p>{display}</p>
      </div>
    </>
  );
}

export default App;
