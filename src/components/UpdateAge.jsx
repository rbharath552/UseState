import { useState } from "react";

function UpdateAge() {
  const [user, setUser] = useState({ name: "John", age: 20 });

  return (
    <div className="p-4">
      <p>{user.name} - {user.age}</p>

      <button
        className="bg-blue-500 text-white px-3 py-1 mt-2"
        onClick={() => setUser({ ...user, age: user.age + 1 })}
      >
        Increase Age
      </button>
    </div>
  );
}
export default UpdateAge