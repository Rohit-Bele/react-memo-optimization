import React, { useState, useMemo } from "react";

// ✅ React.memo clearly visible
const Result = React.memo(function Result({ value }) {
  console.log("Result component rendered");
  return <h2>Result: {value}</h2>;
});

export default function App() {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(1);

  const heavyCalculation = (num) => {
    console.log("Heavy calculation running...");
    let total = 0;
    for (let i = 0; i < 500000000; i++) {
      total += num;
    }
    return total;
  };

  // ✅ useMemo
  const memoizedResult = useMemo(() => {
    return heavyCalculation(number);
  }, [number]);

  return (
    <>
      <Result value={memoizedResult} />

      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />
    </>
  );
}
