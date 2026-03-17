import { useState } from "react";

function UpdateCity() {
  const [person, setPerson] = useState({
    name: "John",
    role: "Developer",
    city: "Chennai"
  });

  return (
    <div className="p-4">
      <p>{person.city}</p>

      <button
        className="bg-purple-500 text-white px-3 py-1"
        onClick={() => setPerson({ ...person, city: "Delhi" })}
      >
        Change City
      </button>
    </div>
  );
}
export default UpdateCity