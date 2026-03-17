import { useState } from "react";

function Numbers() {
  const [nums, setNums] = useState([1, 2, 3]);

  return (
    <div className="p-4">
      {nums.map((n, i) => (
        <p key={i}>{n}</p>
      ))}

      <button
        className="bg-blue-500 text-white px-3 py-1"
        onClick={() => setNums([...nums, nums.length + 1])}
      >
        Add Number
      </button>
    </div>
  );
}
export default Numbers