import { useState } from "react";
import Buttons from "./Button";
import Num from "./Num";





function App() {
  const [num, setNum] = useState(0);
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');
  return (
    <div className="App">
      <h1>{num}</h1>
      <Num num={num} />
      <Buttons setNum={setNum} num={num} setNum1={setNum1}
       num1={num1} setNum2={setNum2} num2={num2} result={result} setResult={setResult} />
    </div>
  );
}

export default App;
