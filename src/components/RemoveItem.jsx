import { useState } from "react";

function RemoveItem() {
  const [items, setItems] = useState(["A", "B", "C"]);

  return (
    <div className="p-4">
      {items.map((i, index) => (
        <p key={index}>{i}</p>
      ))}

      <button
        className="bg-red-500 text-white px-3 py-1 mt-2"
        onClick={() => setItems(items.slice(0, -1))}
      >
        Remove Last
      </button>
    </div>
  );
}
export default RemoveItem