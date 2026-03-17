import { useState } from "react";

function ChangeName() {
  const [name, setName] = useState("John");

  return (
    <div className="p-4">
      <p>{name}</p>

      <button
        className="bg-green-500 text-white px-3 py-1 mt-2"
        onClick={() => setName("Mike")}
      >
        Change Name
      </button>
    </div>
  );
}
export default ChangeName