import { useState } from "react";

function LoginStatus() {
  const [login, setLogin] = useState(false);

  return (
    <div className="p-4">
      <button className="bg-blue-500 text-white px-3 py-1" onClick={() => setLogin(!login)}>
        Toggle Login
      </button>

      <p className="mt-2">{login ? "Welcome User" : "Please Login"}</p>
    </div>
  );
}
export default LoginStatus