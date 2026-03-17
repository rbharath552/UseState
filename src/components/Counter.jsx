import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-4">
      <h2 className="text-xl">{count}</h2>

      <div className="flex gap-2 mt-2">
        <button className="bg-blue-500 text-white px-3 py-1" onClick={() => setCount(count + 1)}>+</button>
        <button className="bg-red-500 text-white px-3 py-1" onClick={() => setCount(count - 1)}>-</button>
        <button className="bg-gray-500 text-white px-3 py-1" onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

export default Counter;