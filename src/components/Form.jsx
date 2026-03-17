import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="p-4 flex flex-col gap-2">
      <input className="border p-2" placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input className="border p-2" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />

      <p>{name}</p>
      <p>{email}</p>
    </div>
  );
}
export default Form