import { useState } from "react";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  return (
    <div className="p-4">
      <button
        className="bg-black text-white px-4 py-1"
        onClick={() => setDark(!dark)}
      >
        {dark ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}
export default ThemeToggle