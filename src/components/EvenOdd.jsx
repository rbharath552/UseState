import { useState } from "react";

function EvenOdd() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-4">
      <h2>{count}</h2>
      <p>{count % 2 === 0 ? "Even" : "Odd"}</p>

      <button
        className="bg-blue-500 text-white px-3 py-1"
        onClick={() => setCount(count + 1)}
      >
        Increase
      </button>
    </div>
  );
}
export default EvenOdd