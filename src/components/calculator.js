import React, { useEffect } from "react";
import { useState } from "react";
function Calculator() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [operation, setOperation] = useState("+");
  const caulate = () => {
    const n1 = parseFloat(num1) || 0;
    const n2 = parseFloat(num2) || 0;
    switch (operation) {
      case "+": return n1 + n2;
      case "-": return n1 - n2;
      case "*": return n1 * n2;
      case "/": return n1 / n2;
      default: return 0;
    }
  };
useEffect(()=>{
    const result = caulate();
    localStorage.setItem("result", result);}, [num1,num2,operation] );

  return (
    <div>
      <input
        type="text"
        placeholder="הכנס מספר"
        onChange={(e) => setNum1(e.target.value)}
      ></input>
      <input
        type="text"
        placeholder="הכנס מספר"
        onChange={(e) => setNum2(e.target.value)}
      ></input>
            <button onClick={()=>setOperation("+")}>+</button>
            <button onClick={()=>setOperation("-")}>-</button>
             < button onClick={()=>setOperation("*")}>*</button>
            <button onClick={()=>setOperation("/")}>/</button>


<h1>Result: {caulate()}</h1>
    </div>
  );
}
    export default Calculator;
